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
import { useCreateTax, useUpdateTax } from "../tax-hook";
import { taxCreateSchema, taxUpdateSchema } from "../tax-schema";
import type { Tax, TaxCreateForm, TaxUpdateForm } from "../tax-type";

export function TaxForm({ item }: { item?: Tax }) {
	const navigate = useNavigate();
	const create = useCreateTax();
	const update = useUpdateTax();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					aliquotaIcms: item.aliquotaIcms,
					aliquotaIpi: item.aliquotaIpi,
					productOrigin: item.productOrigin,
					taxConfiguration: item.taxConfiguration,
				}
			: {
					aliquotaIcms: 0,
					aliquotaIpi: 0,
					productOrigin: "",
					taxConfiguration: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? taxUpdateSchema : taxCreateSchema).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as TaxUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as TaxCreateForm);
			await navigate({ to: "/tributacoes" });
		} catch {
			setError("Não foi possível salvar tributação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} tributação
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="tax-aliquotaIcms">ICMS (%)</FieldLabel>
								<Input
									id="tax-aliquotaIcms"
									type="number"
									required
									value={String(values.aliquotaIcms ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											aliquotaIcms: Number(e.target.value),
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="tax-aliquotaIpi">IPI (%)</FieldLabel>
								<Input
									id="tax-aliquotaIpi"
									type="number"
									required
									value={String(values.aliquotaIpi ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											aliquotaIpi: Number(e.target.value),
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="tax-productOrigin">Origem</FieldLabel>
								<Input
									id="tax-productOrigin"
									type="text"
									required
									value={String(values.productOrigin ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											productOrigin: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="tax-taxConfiguration">
									Configuração
								</FieldLabel>
								<Input
									id="tax-taxConfiguration"
									type="text"
									required
									value={String(values.taxConfiguration ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											taxConfiguration: e.target.value,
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
