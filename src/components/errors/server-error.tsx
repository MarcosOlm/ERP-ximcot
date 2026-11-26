import { useState } from "react";
import { Button } from "#/components/ui/button";
import { ErrorPage } from "./error-page";

export function ServerError({
	onRetry,
	retryLabel = "Tentar novamente",
	description = "Ocorreu um erro no servidor. Tente novamente em instantes.",
}: {
	onRetry: () => unknown;
	retryLabel?: string;
	description?: string;
}) {
	const [pending, setPending] = useState(false);
	return (
		<ErrorPage
			code="500"
			title="Não foi possível concluir a solicitação"
			actions={
				<Button
					type="button"
					disabled={pending}
					onClick={async () => {
						setPending(true);
						try {
							await onRetry();
						} finally {
							setPending(false);
						}
					}}
				>
					{pending ? "Tentando novamente..." : retryLabel}
				</Button>
			}
		>
			{description}
		</ErrorPage>
	);
}
