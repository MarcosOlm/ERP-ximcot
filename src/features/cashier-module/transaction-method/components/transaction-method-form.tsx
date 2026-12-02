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
import { Switch } from "#/components/ui/switch";
import {
	useCreateTransactionMethod,
	useUpdateTransactionMethod,
} from "../transaction-method-hook";
import {
	transactionMethodCreateSchema,
	transactionMethodUpdateSchema,
} from "../transaction-method-schema";
import type {
	TransactionMethod,
	TransactionMethodCreateForm,
	TransactionMethodUpdateForm,
} from "../transaction-method-type";

export function TransactionMethodForm({ item }: { item?: TransactionMethod }) {
	const navigate = useNavigate();
	const create = useCreateTransactionMethod();
	const update = useUpdateTransactionMethod();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					isIncome: item.isIncome,
					isNegative: item.isNegative,
				}
			: {
					name: "",
					isIncome: false,
					isNegative: false,
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? transactionMethodUpdateSchema : transactionMethodCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as TransactionMethodUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as TransactionMethodCreateForm);
			await navigate({ to: "/frente-caixa/tipos-movimentacao" });
		} catch {
			setError("Não foi possível salvar tipo de movimentação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} tipo de movimentação
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="transaction-method-name">Nome</FieldLabel>
								<Input
									id="transaction-method-name"
									placeholder="Ex.: Sangria"
									type="text"
									required
									value={String(values.name ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											name: e.target.value,
										}))
									}
								/>
							</Field>
							<Field
								className="flex items-center gap-sm"
								orientation="horizontal"
							>
								<Switch
									id="transaction-method-form-switch-1"
									checked={Boolean(values.isIncome)}
									onCheckedChange={(checked) =>
										setValues((current) => ({
											...current,
											isIncome: checked,
										}))
									}
								/>
								<FieldLabel htmlFor="transaction-method-form-switch-1">
									Entrada
								</FieldLabel>
							</Field>
							<Field
								className="flex items-center gap-sm"
								orientation="horizontal"
							>
								<Switch
									id="transaction-method-form-switch-2"
									checked={Boolean(values.isNegative)}
									onCheckedChange={(checked) =>
										setValues((current) => ({
											...current,
											isNegative: checked,
										}))
									}
								/>
								<FieldLabel htmlFor="transaction-method-form-switch-2">
									Valor negativo
								</FieldLabel>
							</Field>
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button
									type="submit"
									disabled={create.isPending || update.isPending}
								>
									{create.isPending || update.isPending
										? "Salvando..."
										: "Salvar"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
