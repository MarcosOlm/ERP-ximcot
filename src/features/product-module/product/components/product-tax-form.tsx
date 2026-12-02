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
import { parseNumericInput } from "#/lib/field-validation";
import { useCreateTax, useUpdateTax } from "../../tax/tax-hook";
import { taxCreateSchema } from "../../tax/tax-schema";
import type { Product } from "../product-type";

export function ProductTaxForm({
	product,
	onSaved,
}: {
	product: Product;
	onSaved: () => Promise<void>;
}) {
	const [values, setValues] = useState(() => ({
		aliquotaIcms: String(product.tax?.aliquotaIcms ?? ""),
		aliquotaIpi: String(product.tax?.aliquotaIpi ?? ""),
		productOrigin: product.tax?.productOrigin.trim() ?? "",
		taxConfiguration: product.tax?.taxConfiguration.trim() ?? "",
		productForeignId: product.id,
	}));
	const [error, setError] = useState("");
	const create = useCreateTax();
	const update = useUpdateTax();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = taxCreateSchema.safeParse({
			...values,
			aliquotaIcms: parseNumericInput(values.aliquotaIcms),
			aliquotaIpi: parseNumericInput(values.aliquotaIpi),
			productForeignId: product.id,
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			const { productForeignId: _productForeignId, ...taxValues } = parsed.data;
			if (product.tax) {
				await update.mutateAsync({
					input: taxValues,
					identity: { id: product.tax.id },
				});
			} else {
				await create.mutateAsync(parsed.data);
			}
			await onSaved();
			setError("");
		} catch {
			setError("Não foi possível salvar a tributação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Tributação do produto</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							{(
								[
									["aliquotaIcms", "ICMS (%)"],
									["aliquotaIpi", "IPI (%)"],
								] as const
							).map(([key, label]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`product-tax-${key}`}>
										{label}
									</FieldLabel>
									<NumericInput
										id={`product-tax-${key}`}
										placeholder="Ex.: 0,00"
										decimal
										required
										value={values[key]}
										onChange={(event) =>
											setValues((current) => ({
												...current,
												[key]: event.target.value,
											}))
										}
									/>
								</Field>
							))}
							{(
								[
									["productOrigin", "Origem", "Ex.: 0"],
									["taxConfiguration", "Configuração", "Ex.: 00"],
								] as const
							).map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`product-tax-${key}`}>
										{label}
									</FieldLabel>
									<Input
										id={`product-tax-${key}`}
										placeholder={placeholder}
										required
										maxLength={key === "productOrigin" ? 1 : 2}
										value={values[key]}
										onChange={(event) =>
											setValues((current) => ({
												...current,
												[key]: event.target.value,
											}))
										}
									/>
								</Field>
							))}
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
										: "Salvar tributação"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
