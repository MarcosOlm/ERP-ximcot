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
import { useCreateDeposit, useUpdateDeposit } from "../deposit-hook";
import { depositCreateSchema, depositUpdateSchema } from "../deposit-schema";
import type {
	Deposit,
	DepositCreateForm,
	DepositUpdateForm,
} from "../deposit-type";

export function DepositForm({ item }: { item?: Deposit }) {
	const navigate = useNavigate();
	const create = useCreateDeposit();
	const update = useUpdateDeposit();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
				}
			: {
					name: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? depositUpdateSchema : depositCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as DepositUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as DepositCreateForm);
			await navigate({ to: "/depositos" });
		} catch {
			setError("Não foi possível salvar depósito.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} depósito</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="deposit-name">Nome</FieldLabel>
								<Input
									id="deposit-name"
									placeholder="Ex.: Depósito principal"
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
