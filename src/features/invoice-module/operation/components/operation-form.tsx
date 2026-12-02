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
import { useCreateOperation, useUpdateOperation } from "../operation-hook";
import {
	operationCreateSchema,
	operationUpdateSchema,
} from "../operation-schema";
import type {
	Operation,
	OperationCreateForm,
	OperationUpdateForm,
} from "../operation-type";

export function OperationForm({ item }: { item?: Operation }) {
	const navigate = useNavigate();
	const create = useCreateOperation();
	const update = useUpdateOperation();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					isInput: item.isInput,
				}
			: {
					name: "",
					isInput: false,
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? operationUpdateSchema : operationCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as OperationUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as OperationCreateForm);
			await navigate({ to: "/operacoes" });
		} catch {
			setError("Não foi possível salvar operação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} operação</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="operation-name">Nome</FieldLabel>
								<Input
									id="operation-name"
									placeholder="Ex.: Entrada de mercadoria"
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
									id="operation-form-switch-1"
									checked={Boolean(values.isInput)}
									onCheckedChange={(checked) =>
										setValues((current) => ({ ...current, isInput: checked }))
									}
								/>
								<FieldLabel htmlFor="operation-form-switch-1">
									Entrada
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
