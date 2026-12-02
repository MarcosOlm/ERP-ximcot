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
import { useCreateSeller, useUpdateSeller } from "../seller-hook";
import { sellerCreateSchema, sellerUpdateSchema } from "../seller-schema";
import type {
	Seller,
	SellerCreateForm,
	SellerUpdateForm,
} from "../seller-type";

export function SellerForm({ item }: { item?: Seller }) {
	const navigate = useNavigate();
	const create = useCreateSeller();
	const update = useUpdateSeller();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					document: item.document,
					email: item.email ?? null,
					telephone: item.telephone ?? null,
					isEnable: item.isEnable,
				}
			: {
					name: "",
					document: "",
					email: null,
					telephone: null,
					isEnable: false,
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? sellerUpdateSchema : sellerCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as SellerUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as SellerCreateForm);
			await navigate({ to: "/vendedor" });
		} catch {
			setError("Não foi possível salvar vendedor.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} vendedor</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="seller-name">Nome</FieldLabel>
								<Input
									id="seller-name"
									placeholder="Nome do vendedor"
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
								<FieldLabel htmlFor="seller-document">Documento</FieldLabel>
								<Input
									id="seller-document"
									placeholder="CPF ou CNPJ"
									mask="document"
									type="text"
									required
									value={String(values.document ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											document: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="seller-email">E-mail</FieldLabel>
								<Input
									id="seller-email"
									placeholder="nome@empresa.com.br"
									type="email"
									value={String(values.email ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											email: e.target.value || null,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="seller-telephone">Telefone</FieldLabel>
								<Input
									id="seller-telephone"
									placeholder="(81) 91234-5678"
									mask="telephone"
									type="text"
									value={String(values.telephone ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											telephone: e.target.value || null,
										}))
									}
								/>
							</Field>
							{item && (
								<Field
									className="flex items-center gap-sm"
									orientation="horizontal"
								>
									<Switch
										id="seller-form-switch-1"
										checked={Boolean(values.isEnable)}
										onCheckedChange={(checked) =>
											setValues((current) => ({
												...current,
												isEnable: checked,
											}))
										}
									/>
									<FieldLabel htmlFor="seller-form-switch-1">Ativo</FieldLabel>
								</Field>
							)}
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
