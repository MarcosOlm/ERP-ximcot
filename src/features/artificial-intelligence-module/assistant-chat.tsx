import { Dialog } from "@base-ui/react/dialog";
import {
	ArrowUpIcon,
	CircleNotchIcon,
	SparkleIcon,
	TrashIcon,
	XIcon,
} from "@phosphor-icons/react";
import { isAxiosError } from "axios";
import {
	type FormEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import { Button } from "#/components/ui/button";
import { Marker, MarkerContent, MarkerIcon } from "#/components/ui/marker";
import {
	MessageScroller,
	MessageScrollerButton,
	MessageScrollerContent,
	MessageScrollerItem,
	MessageScrollerProvider,
	MessageScrollerViewport,
} from "#/components/ui/message-scroller";
import { Textarea } from "#/components/ui/textarea";
import { AssistantMarkdown } from "./assistant-markdown";
import { sendPrompt } from "./prompt-service";

type Message = { id: string; role: "user" | "assistant"; text: string };
type ChatError = { message: string; prompt: string };

function errorMessage(error: unknown) {
	if (isAxiosError(error)) {
		if (error.response?.status === 401)
			return "Sua sessão expirou. Entre novamente para continuar.";
		if (error.response?.status === 403)
			return "Você não tem permissão para consultar a IA nesta filial.";
		if (error.response?.status === 429)
			return "Muitas consultas no momento. Aguarde um pouco e tente novamente.";
		if (error.code === "ECONNABORTED")
			return "A resposta demorou mais que o esperado. Tente novamente.";
	}
	return "Não foi possível consultar a IA. Tente novamente.";
}

export function AssistantChat({
	open,
	onOpenChange,
	companyName,
	branchName,
	triggerRef,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	companyName: string;
	branchName: string;
	triggerRef: RefObject<HTMLButtonElement | null>;
}) {
	const [messages, setMessages] = useState<Message[]>([]);
	const [draft, setDraft] = useState("");
	const [pending, setPending] = useState(false);
	const [error, setError] = useState<ChatError | null>(null);
	const request = useRef<AbortController | null>(null);
	const composerRef = useRef<HTMLTextAreaElement>(null);

	// The parent keys this component by user and company token. Abort old requests
	// on a context change so a late reply cannot enter another company's chat.
	useEffect(
		() => () => {
			request.current?.abort();
		},
		[],
	);

	async function send(text: string, appendMessage = true) {
		const prompt = text.trim();
		if (!prompt || prompt.length > 10_000 || request.current) return;
		const controller = new AbortController();
		request.current = controller;
		setPending(true);
		setError(null);
		setDraft("");
		if (appendMessage) {
			setMessages((current) => [
				...current,
				{ id: crypto.randomUUID(), role: "user", text: prompt },
			]);
		}
		try {
			const answer = await sendPrompt(prompt, controller.signal);
			if (!controller.signal.aborted) {
				setMessages((current) => [
					...current,
					{ id: crypto.randomUUID(), role: "assistant", text: answer },
				]);
			}
		} catch (cause) {
			if (!controller.signal.aborted) {
				setError({ message: errorMessage(cause), prompt });
				setDraft(prompt);
			}
		} finally {
			if (!controller.signal.aborted) {
				request.current = null;
				setPending(false);
			}
		}
	}

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		void send(draft);
	}

	return (
		<Dialog.Root
			open={open}
			onOpenChange={onOpenChange}
			modal={false}
			disablePointerDismissal
		>
			<Dialog.Portal>
				<Dialog.Popup
					id="erp-assistant-chat"
					initialFocus={composerRef}
					finalFocus={triggerRef}
					className="fixed right-sm bottom-sm z-50 flex h-[min(38rem,calc(100dvh-var(--space-md)))] w-[calc(100vw-var(--space-md))] max-w-[28rem] flex-col overflow-hidden rounded border border-border bg-background text-foreground shadow-lg outline-none sm:right-lg sm:bottom-lg sm:h-[min(38rem,calc(100dvh-var(--space-lg)*2))]"
				>
					<header className="flex shrink-0 items-center gap-sm border-b border-border p-md">
						<SparkleIcon
							className="size-5 shrink-0 text-primary"
							weight="duotone"
							aria-hidden="true"
						/>
						<div className="min-w-0 flex-1">
							<Dialog.Title className="text-md-body font-medium">
								Assistente IA
							</Dialog.Title>
							<Dialog.Description
								className="truncate text-xs text-muted-foreground"
								title={`${companyName} · ${branchName}`}
							>
								{companyName} · {branchName}
							</Dialog.Description>
						</div>
						<Button
							type="button"
							variant="ghost"
							size="icon"
							aria-label="Limpar conversa"
							disabled={pending || messages.length === 0}
							onClick={() => {
								setMessages([]);
								setError(null);
								setDraft("");
							}}
						>
							<TrashIcon aria-hidden="true" />
						</Button>
						<Dialog.Close
							render={
								<Button
									type="button"
									variant="ghost"
									size="icon"
									aria-label="Fechar conversa com a IA"
								/>
							}
						>
							<XIcon aria-hidden="true" />
						</Dialog.Close>
					</header>

					<MessageScrollerProvider
						autoScroll
						defaultScrollPosition="last-anchor"
					>
						<MessageScroller className="min-h-0 flex-1">
							<MessageScrollerViewport aria-label="Conversa com a IA">
								<MessageScrollerContent className="gap-md p-md">
									{messages.length === 0 && (
										<MessageScrollerItem messageId="welcome">
											<p className="text-sm-body font-medium">
												Como posso ajudar?
											</p>
											<p className="mt-sm text-sm-body text-muted-foreground">
												Consulte produtos, pedidos e informações da empresa
												selecionada.
											</p>
										</MessageScrollerItem>
									)}
									{messages.map((message) => (
										<MessageScrollerItem
											key={message.id}
											messageId={message.id}
											scrollAnchor={message.role === "user"}
											className={message.role === "user" ? "ml-xl" : "mr-md"}
										>
											<p className="mb-sm text-xs font-medium text-muted-foreground">
												{message.role === "user" ? "Você" : "Assistente IA"}
											</p>
											{message.role === "user" ? (
												<p className="whitespace-pre-wrap wrap-anywhere rounded bg-primary p-md text-sm-body text-primary-foreground">
													{message.text}
												</p>
											) : (
												<AssistantMarkdown>{message.text}</AssistantMarkdown>
											)}
										</MessageScrollerItem>
									))}
									{pending && (
										<MessageScrollerItem messageId="loading">
											<Marker role="status">
												<MarkerIcon>
													<CircleNotchIcon className="motion-safe:animate-spin" />
												</MarkerIcon>
												<MarkerContent>Consultando o ERP…</MarkerContent>
											</Marker>
										</MessageScrollerItem>
									)}
									{error && (
										<MessageScrollerItem messageId="error">
											<p role="alert" className="text-sm-body text-destructive">
												{error.message}
											</p>
											<Button
												type="button"
												variant="outline"
												className="mt-sm"
												onClick={() => void send(error.prompt, false)}
											>
												Tentar novamente
											</Button>
										</MessageScrollerItem>
									)}
								</MessageScrollerContent>
							</MessageScrollerViewport>
							<MessageScrollerButton aria-label="Ir para a última mensagem" />
						</MessageScroller>
					</MessageScrollerProvider>

					<form
						onSubmit={submit}
						className="shrink-0 border-t border-border p-md"
					>
						<label htmlFor="erp-assistant-prompt" className="sr-only">
							Mensagem para a IA
						</label>
						<div className="flex items-end gap-sm">
							<Textarea
								ref={composerRef}
								id="erp-assistant-prompt"
								value={draft}
								onChange={(event) => setDraft(event.target.value)}
								placeholder="Pergunte sobre o ERP…"
								maxLength={10_000}
								rows={2}
								readOnly={pending}
								className="max-h-32 min-h-16 resize-none rounded p-sm text-sm-body"
								onKeyDown={(event) => {
									if (
										event.key === "Enter" &&
										!event.shiftKey &&
										!event.nativeEvent.isComposing
									) {
										event.preventDefault();
										event.currentTarget.form?.requestSubmit();
									}
								}}
							/>
							<Button
								type="submit"
								size="icon"
								aria-label="Enviar mensagem"
								disabled={pending || !draft.trim()}
							>
								<ArrowUpIcon aria-hidden="true" />
							</Button>
						</div>
						<p className="mt-sm text-xs text-muted-foreground">
							Enter para enviar · Shift + Enter para nova linha
						</p>
					</form>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
