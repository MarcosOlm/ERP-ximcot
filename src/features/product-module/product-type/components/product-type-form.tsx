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
	useCreateProductType,
	useUpdateProductType,
} from "../product-type-hook";
import {
	productTypeCreateSchema,
	productTypeUpdateSchema,
} from "../product-type-schema";
import type {
	ProductType,
	ProductTypeCreateForm,
	ProductTypeUpdateForm,
} from "../product-type-type";

export function ProductTypeForm({ item }: { item?: ProductType }) {
	const navigate = useNavigate();
	const create = useCreateProductType();
	const update = useUpdateProductType();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					type: item.type,
					isSalable: item.isSalable,
				}
			: {
					type: "",
					isSalable: false,
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? productTypeUpdateSchema : productTypeCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as ProductTypeUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as ProductTypeCreateForm);
			await navigate({ to: "/tipo-produto" });
		} catch {
			setError("Não foi possível salvar tipo de produto.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} tipo de produto
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="product-type-type">Tipo</FieldLabel>
								<Input
									id="product-type-type"
									placeholder="Ex.: Mercadoria para revenda"
									type="text"
									required
									value={String(values.type ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											type: e.target.value,
										}))
									}
								/>
							</Field>
							<Field
								className="flex items-center gap-sm"
								orientation="horizontal"
							>
								<Switch
									id="product-type-form-switch-1"
									checked={Boolean(values.isSalable)}
									onCheckedChange={(checked) =>
										setValues((current) => ({ ...current, isSalable: checked }))
									}
								/>
								<FieldLabel htmlFor="product-type-form-switch-1">
									Permite venda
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
