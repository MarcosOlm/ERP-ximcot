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
	useCreateBankAccount,
	useUpdateBankAccount,
} from "../bank-account-hook";
import {
	bankAccountCreateSchema,
	bankAccountUpdateSchema,
} from "../bank-account-schema";
import type {
	BankAccount,
	BankAccountCreateForm,
	BankAccountUpdateForm,
} from "../bank-account-type";

export function BankAccountForm({ item }: { item?: BankAccount }) {
	const navigate = useNavigate();
	const create = useCreateBankAccount();
	const update = useUpdateBankAccount();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					bank: item.bank,
				}
			: {
					bank: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? bankAccountUpdateSchema : bankAccountCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as BankAccountUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as BankAccountCreateForm);
			await navigate({ to: "/conta-bancaria" });
		} catch {
			setError("Não foi possível salvar conta bancária.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} conta bancária
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="bank-account-bank">Banco</FieldLabel>
								<Input
									id="bank-account-bank"
									placeholder="Ex.: Banco do Brasil"
									type="text"
									required
									value={String(values.bank ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											bank: e.target.value,
										}))
									}
								/>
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
