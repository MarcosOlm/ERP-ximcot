import { useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState } from "react";
import { ReadOnlyScope } from "#/components/read-only-scope";
import { Forbidden } from "./forbidden";
import { ServerError } from "./server-error";
import { watchMutationErrors } from "./watch-mutation-errors";

// Only mutations started on this page may change its error/permission state.
// Remount the scope when the route or branch changes.
export function MutationErrorScope({
	children,
	readOnly,
}: {
	children: ReactNode;
	readOnly: boolean;
}) {
	const client = useQueryClient();
	const [forbidden, setForbidden] = useState(false);
	const [serverError, setServerError] = useState(false);
	useEffect(() => {
		return watchMutationErrors(client, (status) => {
			if (status === 403) setForbidden(true);
			if (status >= 500) setServerError(true);
		});
	}, [client]);
	return (
		<>
			{forbidden && (
				<div className="px-xl pt-xl">
					<Forbidden reason="write" inline />
				</div>
			)}
			{serverError && (
				<ServerError
					onRetry={() => setServerError(false)}
					retryLabel="Voltar ao formulário"
					description="Ocorreu um erro no servidor. Seus dados foram mantidos. Volte ao formulário para tentar salvar novamente."
				/>
			)}
			{/* Keep entered values and multi-step progress when a save fails. */}
			<div hidden={serverError}>
				<ReadOnlyScope readOnly={readOnly || forbidden}>
					{children}
				</ReadOnlyScope>
			</div>
		</>
	);
}
