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
import { useCreateCompany, useUpdateCompany } from "../company-hook";
import { companyCreateSchema, companyUpdateSchema } from "../company-schema";
import type {
	Company,
	CompanyCreateForm,
	CompanyUpdateForm,
} from "../company-type";

export function CompanyForm({ item }: { item?: Company }) {
	const navigate = useNavigate();
	const create = useCreateCompany();
	const update = useUpdateCompany();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					root: item.root,
				}
			: {
					name: "",
					root: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? companyUpdateSchema : companyCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as CompanyUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as CompanyCreateForm);
			await navigate({ to: "/empresas" });
		} catch {
			setError("Não foi possível salvar empresa.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} empresa</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="company-name">Nome</FieldLabel>
								<Input
									id="company-name"
									placeholder="Nome da empresa"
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
							<Field className="grid gap-1">
								<FieldLabel htmlFor="company-root">Raiz do CNPJ</FieldLabel>
								<Input
									id="company-root"
									placeholder="00.000.000"
									mask="cnpjRoot"
									type="text"
									required
									value={String(values.root ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											root: e.target.value,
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
