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
import { SelectCombobox } from "#/components/ui/select-combobox";
import { useCreateBranch, useUpdateBranch } from "../branch-hook";
import { branchCreateSchema, branchUpdateSchema } from "../branch-schema";
import type {
	Branch,
	BranchCreateForm,
	BranchUpdateForm,
} from "../branch-type";

export function BranchForm({
	item,
	companies = [],
}: {
	item?: Branch;
	companies?: { id: string; name: string }[];
}) {
	const navigate = useNavigate();
	const create = useCreateBranch();
	const update = useUpdateBranch();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					branchOrder: item.branchOrder,
					document: item.document ?? "",
					companyForeignId: item.companyForeignId,
				}
			: {
					name: "",
					branchOrder: "",
					document: "",
					companyForeignId: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? branchUpdateSchema : branchCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as BranchUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as BranchCreateForm);
			await navigate({ to: "/filiais" });
		} catch {
			setError("Não foi possível salvar filial.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} filial</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="branch-name">Nome</FieldLabel>
								<Input
									id="branch-name"
									placeholder="Ex.: Filial Recife"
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
								<FieldLabel htmlFor="branch-branchOrder">Ordem</FieldLabel>
								<Input
									id="branch-branchOrder"
									placeholder="Ex.: 0001"
									type="text"
									required
									value={String(values.branchOrder ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											branchOrder: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="branch-document">CNPJ</FieldLabel>
								<Input
									id="branch-document"
									placeholder="00.000.000/0000-00"
									mask="cnpj"
									required
									inputMode="numeric"
									value={String(values.document ?? "")}
									onChange={(event) =>
										setValues((current) => ({
											...current,
											document: event.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="branch-form-1">Empresa</FieldLabel>
								<SelectCombobox
									id="branch-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={String(values.companyForeignId ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											companyForeignId: e.target.value,
										}))
									}
								>
									<option value="">Selecione</option>
									{companies.map((company) => (
										<option key={company.id} value={company.id}>
											{company.name}
										</option>
									))}
								</SelectCombobox>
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
