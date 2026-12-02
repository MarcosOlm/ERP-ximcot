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
import { NumericInput } from "#/components/ui/numeric-input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { parseNumericInput } from "#/lib/field-validation";
import { useCreateCashierTransaction } from "../cashier-transaction-hook";
import { cashierTransactionCreateSchema } from "../cashier-transaction-schema";
import type { CashierTransaction } from "../cashier-transaction-type";
export function CashierTransactionForm({
	methods,
	onSaved,
}: {
	methods: { id: string; name: string }[];
	onSaved: (item: CashierTransaction) => void;
}) {
	const [values, setValues] = useState({
		instant: new Date().toISOString().slice(0, 10),
		value: "",
		transactionMethodForeignId: "",
	});
	const [error, setError] = useState("");
	const create = useCreateCashierTransaction();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = cashierTransactionCreateSchema.safeParse({
			...values,
			value: parseNumericInput(values.value),
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			const saved = await create.mutateAsync(parsed.data);
			setError("");
			onSaved(saved);
		} catch {
			setError("Não foi possível registrar a movimentação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-3">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Nova movimentação</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="transaction-date">Data</FieldLabel>
								<Input
									id="transaction-date"
									type="date"
									required
									value={values.instant}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											instant: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="transaction-value">Valor</FieldLabel>
								<NumericInput
									id="transaction-value"
									placeholder="Ex.: 50,00"
									decimal
									required
									value={values.value}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											value: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="cashier-transaction-form-1">
									Tipo
								</FieldLabel>
								<SelectCombobox
									id="cashier-transaction-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={values.transactionMethodForeignId}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											transactionMethodForeignId: e.target.value,
										}))
									}
								>
									<option value="">Selecione</option>
									{methods.map((method) => (
										<option key={method.id} value={method.id}>
											{method.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-3">
								<Button type="submit" disabled={create.isPending}>
									{create.isPending ? "Salvando..." : "Registrar movimentação"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
