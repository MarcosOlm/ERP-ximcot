import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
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
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{session ? "Alterar sessão" : "Abrir sessão"}
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="session-money">Valor inicial</FieldLabel>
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
							</Field>
							{session && (
								<>
									<Field className="grid gap-1">
										<FieldLabel htmlFor="session-open">Abertura</FieldLabel>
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
									</Field>
									<Field className="grid gap-1">
										<FieldLabel htmlFor="session-close">Fechamento</FieldLabel>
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
									</Field>
								</>
							)}
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button
									type="submit"
									disabled={create.isPending || update.isPending}
								>
									Salvar sessão
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
