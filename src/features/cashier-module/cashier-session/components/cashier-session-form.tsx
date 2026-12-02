import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Checkbox } from "#/components/ui/checkbox";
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
import { NumericInput } from "#/components/ui/numeric-input";
import { parseNumericInput } from "#/lib/field-validation";
import { formatInstant } from "#/lib/format-instant";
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
	const [values, setValues] = useState({
		addCloseInstat: false,
		money: String(session?.money ?? ""),
	});
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			session ? cashierSessionUpdateSchema : cashierSessionCreateSchema
		).safeParse({ ...values, money: parseNumericInput(values.money) });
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
								<NumericInput
									id="session-money"
									placeholder="Ex.: 100,00"
									decimal
									required
									value={values.money}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											money: e.target.value,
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
											readOnly
											value={formatInstant(session.openInstant)}
										/>
									</Field>
									{session.closeInstant ? (
										<Field className="grid gap-1">
											<FieldLabel htmlFor="session-close">
												Fechamento
											</FieldLabel>
											<Input
												id="session-close"
												readOnly
												value={formatInstant(session.closeInstant)}
											/>
										</Field>
									) : (
										<Field orientation="horizontal" className="self-end">
											<Checkbox
												id="session-close"
												checked={values.addCloseInstat}
												onCheckedChange={(checked) =>
													setValues((current) => ({
														...current,
														addCloseInstat: checked,
													}))
												}
											/>
											<FieldLabel htmlFor="session-close">
												Fechar caixa ao salvar
											</FieldLabel>
										</Field>
									)}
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
