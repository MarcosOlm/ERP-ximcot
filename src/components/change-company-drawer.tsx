import { BuildingsIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { type ReactElement, useMemo, useState } from "react";
import { useSelectBranch } from "#/features/auth-module/auth-hook";
import { branchsOptions as branchesOptions } from "#/features/company-module/branch/branch-hook";
import { companyTokenStore } from "#/stores/company-token.store";
import { Button } from "./ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "./ui/drawer";

type BranchTokenPayload = {
	id: string;
	name: string;
};

function getBranchFromToken(
	token: string | undefined,
): BranchTokenPayload | null {
	if (!token) return null;

	try {
		const payload = token.split(".")[1];
		if (!payload) return null;

		const normalizedPayload = payload
			.replace(/-/g, "+")
			.replace(/_/g, "/")
			.padEnd(Math.ceil(payload.length / 4) * 4, "=");
		const bytes = Uint8Array.from(atob(normalizedPayload), (character) =>
			character.charCodeAt(0),
		);
		const decoded = JSON.parse(new TextDecoder().decode(bytes)) as {
			id?: unknown;
			name?: unknown;
		};

		if (typeof decoded.id !== "string" || typeof decoded.name !== "string") {
			return null;
		}

		return { id: decoded.id, name: decoded.name };
	} catch {
		return null;
	}
}

export function ChangeCompanyDrawer({ children }: { children: ReactElement }) {
	const [open, setOpen] = useState(false);
	const [selectionError, setSelectionError] = useState<string | null>(null);
	const token = companyTokenStore((state) => state.token);
	const setCompanyToken = companyTokenStore((state) => state.setToken);
	const currentBranch = useMemo(() => getBranchFromToken(token), [token]);
	const branchesQuery = useQuery({
		...branchesOptions(),
		enabled: open,
	});
	const selectBranch = useSelectBranch();
	const availableBranches = branchesQuery.data?.filter(
		(branch) => branch.id !== currentBranch?.id,
	);

	function handleOpenChange(nextOpen: boolean) {
		setOpen(nextOpen);

		if (nextOpen) {
			setSelectionError(null);
			selectBranch.reset();
		}
	}

	function handleSelectBranch(branchId: string) {
		setSelectionError(null);
		selectBranch.mutate(
			{ branchId },
			{
				onSuccess: ({ token: nextToken }) => {
					setCompanyToken(nextToken);
					setOpen(false);
					window.location.assign("/home");
				},
				onError: () => {
					setSelectionError("Não foi possível acessar a filial selecionada.");
				},
			},
		);
	}

	return (
		<Drawer onOpenChange={handleOpenChange} open={open} swipeDirection="left">
			<DrawerTrigger render={children} />
			<DrawerContent className="dark border-sidebar-border bg-sidebar text-sidebar-foreground sm:[--drawer-content-width:26rem]">
				<DrawerHeader className="gap-md border-b border-sidebar-border p-xl pb-lg text-left">
					<div className="flex items-start justify-between gap-md">
						<div className="space-y-sm">
							<DrawerTitle className="font-display text-md-display font-normal text-sidebar-foreground">
								Trocar filial
							</DrawerTitle>
							<DrawerDescription className="text-sm-body text-sidebar-foreground/55">
								Selecione a filial que deseja acessar.
							</DrawerDescription>
						</div>
						<DrawerClose
							aria-label="Fechar"
							render={
								<Button
									className="size-xl rounded border-sidebar-border bg-transparent text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
									size="icon"
									variant="outline"
								/>
							}
						>
							<XIcon className="size-md" />
						</DrawerClose>
					</div>

					<div className="flex items-center gap-md rounded border border-sidebar-border bg-sidebar-accent/50 p-md">
						<span className="flex size-xl shrink-0 items-center justify-center bg-primary text-primary-foreground rounded">
							<BuildingsIcon className="size-md" weight="duotone" />
						</span>
						<span className="min-w-0 flex-1">
							<span className="block text-xs font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
								Filial atual
							</span>
							<span className="mt-0.5 block truncate text-sm-body font-medium text-sidebar-foreground">
								{currentBranch?.name ?? "Filial não identificada"}
							</span>
						</span>
						<CheckIcon
							className="size-md shrink-0 text-primary"
							weight="bold"
						/>
					</div>
				</DrawerHeader>

				<section className="min-h-0 flex-1 overflow-y-auto px-xl py-lg">
					<h3 className="mb-sm text-xs font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
						Outras filiais
					</h3>

					{branchesQuery.isPending && (
						<p className="py-md text-sm-body text-sidebar-foreground/55">
							Carregando filiais...
						</p>
					)}

					{branchesQuery.isError && (
						<div className="grid gap-md py-md">
							<p className="text-sm-body text-destructive" role="alert">
								Não foi possível carregar as filiais.
							</p>
							<Button
								className="w-fit rounded border-sidebar-border bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
								onClick={() => branchesQuery.refetch()}
								type="button"
								variant="outline"
							>
								Tentar novamente
							</Button>
						</div>
					)}

					{availableBranches && availableBranches.length > 0 && (
						<ul
							className="divide-y divide-sidebar-border"
							aria-label="Filiais disponíveis"
						>
							{availableBranches.map((branch) => {
								const isSelecting =
									selectBranch.isPending &&
									selectBranch.variables?.branchId === branch.id;

								return (
									<li key={branch.id}>
										<button
											className="group flex w-full items-center gap-md py-md text-left outline-none transition-colors hover:text-primary focus-visible:text-primary disabled:cursor-wait disabled:opacity-60"
											disabled={selectBranch.isPending}
											onClick={() => handleSelectBranch(branch.id)}
											type="button"
										>
											<span className="flex size-xl shrink-0 items-center justify-center border border-sidebar-border rounded text-sidebar-foreground/50 transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
												<BuildingsIcon className="size-md" weight="duotone" />
											</span>
											<span className="min-w-0 flex-1">
												<span className="block truncate text-sm-body font-medium">
													{branch.name}
												</span>
												<span className="mt-0.5 block truncate text-xs text-sidebar-foreground/35">
													Filial {branch.branchOrder}
												</span>
											</span>
											<span className="text-xs text-sidebar-foreground/35 transition-colors group-hover:text-primary">
												{isSelecting ? "Acessando..." : "Acessar"}
											</span>
										</button>
									</li>
								);
							})}
						</ul>
					)}

					{availableBranches?.length === 0 && (
						<p className="py-md text-sm-body text-sidebar-foreground/55">
							Nenhuma outra filial disponível.
						</p>
					)}

					{selectionError && (
						<p className="mt-md text-sm-body text-destructive" role="alert">
							{selectionError}
						</p>
					)}
				</section>

				<DrawerFooter className="border-t border-sidebar-border p-4">
					<DrawerClose
						render={
							<Button
								className="border-sidebar-border rounded bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
								size="lg"
								variant="outline"
							/>
						}
					>
						Cancelar
					</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}
