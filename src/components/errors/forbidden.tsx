import { ErrorPage } from "./error-page";

export type ForbiddenReason = "view" | "dependencies" | "write";

const messages: Record<ForbiddenReason, string> = {
	view: "Você não tem permissão para visualizar este conteúdo.",
	dependencies:
		"Você tem acesso a este módulo, mas não tem permissão para consultar todos os módulos necessários para criar ou alterar este registro. Solicite a liberação ao administrador.",
	write:
		"Você não tem permissão para criar ou alterar este registro. O envio foi desabilitado. Solicite a liberação ao administrador.",
};

export function Forbidden({
	reason = "view",
	inline = false,
}: {
	reason?: ForbiddenReason;
	inline?: boolean;
}) {
	if (inline)
		return (
			<p
				role="alert"
				className="rounded border border-destructive/30 bg-destructive/10 px-md py-md text-sm-body text-destructive"
			>
				{messages[reason]}
			</p>
		);
	return (
		<ErrorPage
			code="403"
			title={
				reason === "dependencies" ? "Permissões insuficientes" : "Acesso negado"
			}
		>
			{messages[reason]}
		</ErrorPage>
	);
}
