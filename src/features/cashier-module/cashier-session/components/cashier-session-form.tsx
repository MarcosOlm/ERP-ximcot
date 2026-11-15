import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import {
	useCreateCashierSession,
	useUpdateCashierSession,
} from "../cashier-session-hook";
import {
	cashierSessionCreateSchema,
	cashierSessionUpdateSchema,
} from "../cashier-session-schema";
import type {
	CashierSession,
	CashierSessionCreateForm,
	CashierSessionUpdateForm,
} from "../cashier-session-type";
export function CashierSessionForm({ session }: { session?: CashierSession }) {
	const navigate = useNavigate();
	const create = useCreateCashierSession();
	const update = useUpdateCashierSession();
	const [values, setValues] = useState<CashierSessionUpdateForm>({
		openInstant: session?.openInstant ?? new Date().toISOString().slice(0, 10),
		closeInstant: session?.closeInstant ?? null,
		money: session?.money ?? 0,
	});
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			session ? cashierSessionUpdateSchema : cashierSessionCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (session)
				await update.mutateAsync({
					input: parsed.data as CashierSessionUpdateForm,
					identity: { id: session.id },
				});
			else await create.mutateAsync(parsed.data as CashierSessionCreateForm);
			await navigate({ to: "/frente-caixa/sessoes" });
		} catch {
			setError("Não foi possível salvar a sessão.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						{session ? "Alterar sessão" : "Abrir sessão"}
					</h2>
					<label htmlFor="session-money" className="grid gap-1">
						Valor inicial
						<Input
							id="session-money"
							type="number"
							step="0.01"
							min="0"
							required
							value={values.money}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									money: Number(e.target.value),
								}))
							}
						/>
					</label>
					{session && (
						<>
							<label htmlFor="session-open" className="grid gap-1">
								Abertura
								<Input
									id="session-open"
									required
									value={values.openInstant}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											openInstant: e.target.value,
										}))
									}
								/>
							</label>
							<label htmlFor="session-close" className="grid gap-1">
								Fechamento
								<Input
									id="session-close"
									value={values.closeInstant ?? ""}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											closeInstant: e.target.value || null,
										}))
									}
								/>
							</label>
						</>
					)}
					{error && (
						<p role="alert" className="text-destructive sm:col-span-2">
							{error}
						</p>
					)}
					<div className="sm:col-span-2">
						<Button
							type="submit"
							disabled={create.isPending || update.isPending}
						>
							Salvar sessão
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
