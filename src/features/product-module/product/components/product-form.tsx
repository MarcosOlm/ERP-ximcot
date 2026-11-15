import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateProduct, useUpdateProduct } from "../product-hook";
import { productCreateSchema, productUpdateSchema } from "../product-schema";
import type {
	Product,
	ProductCreateForm,
	ProductUpdateForm,
} from "../product-type";

type Choice = { id: string; name: string };
type Props = {
	product?: Product;
	partners: Choice[];
	types: { id: string; type: string }[];
	taxes: { id: string; aliquotaIcms: number; aliquotaIpi: number }[];
};
export function ProductForm({ product, partners, types, taxes }: Props) {
	const navigate = useNavigate();
	const create = useCreateProduct();
	const update = useUpdateProduct();
	const [values, setValues] = useState<ProductUpdateForm>(() => ({
		code: product?.code ?? "",
		description: product?.description ?? "",
		manufactorCode: product?.manufactorCode ?? "",
		brand: product?.brand ?? null,
		observation: product?.observation ?? null,
		ncm: product?.ncm ?? "",
		manufactorForeignId: product?.manufactorForeignId ?? "",
		taxForeignId: product?.taxForeignId ?? "",
		productTypeForeignId: product?.productTypeForeignId ?? "",
		isEnable: product?.isEnable ?? true,
	}));
	const [error, setError] = useState("");
	const change = (
		key: keyof ProductUpdateForm,
		value: string | boolean | null,
	) => setValues((current) => ({ ...current, [key]: value }));
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			product ? productUpdateSchema : productCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (product)
				await update.mutateAsync({
					input: parsed.data as ProductUpdateForm,
					identity: { id: product.id },
				});
			else await create.mutateAsync(parsed.data as ProductCreateForm);
			await navigate({ to: "/produtos" });
		} catch {
			setError("Não foi possível salvar o produto.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						Informações do produto
					</h2>
					{(
						[
							["code", "Código"],
							["description", "Descrição"],
							["manufactorCode", "Referência do fabricante"],
							["ncm", "NCM"],
						] as const
					).map(([key, label]) => (
						<label key={key} htmlFor={`product-${key}`} className="grid gap-1">
							{label}
							<Input
								id={`product-${key}`}
								required
								value={values[key]}
								onChange={(e) => change(key, e.target.value)}
							/>
						</label>
					))}
					{(
						[
							["brand", "Marca"],
							["observation", "Observação"],
						] as const
					).map(([key, label]) => (
						<label key={key} htmlFor={`product-${key}`} className="grid gap-1">
							{label}
							<Input
								id={`product-${key}`}
								value={values[key] ?? ""}
								onChange={(e) => change(key, e.target.value || null)}
							/>
						</label>
					))}
					<label className="grid gap-1">
						Fabricante
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={values.manufactorForeignId}
							onChange={(e) => change("manufactorForeignId", e.target.value)}
						>
							<option value="">Selecione</option>
							{partners.map((item) => (
								<option key={item.id} value={item.id}>
									{item.name}
								</option>
							))}
						</select>
					</label>
					<label className="grid gap-1">
						Tipo de produto
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={values.productTypeForeignId}
							onChange={(e) => change("productTypeForeignId", e.target.value)}
						>
							<option value="">Selecione</option>
							{types.map((item) => (
								<option key={item.id} value={item.id}>
									{item.type}
								</option>
							))}
						</select>
					</label>
					<label className="grid gap-1">
						Tributação
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={values.taxForeignId}
							onChange={(e) => change("taxForeignId", e.target.value)}
						>
							<option value="">Selecione</option>
							{taxes.map((item) => (
								<option key={item.id} value={item.id}>
									ICMS {item.aliquotaIcms}% / IPI {item.aliquotaIpi}%
								</option>
							))}
						</select>
					</label>
					{product && (
						<label className="flex items-center gap-sm">
							<input
								type="checkbox"
								checked={values.isEnable}
								onChange={(e) => change("isEnable", e.target.checked)}
							/>
							Ativo
						</label>
					)}
					{error && (
						<p role="alert" className="text-destructive sm:col-span-2">
							{error}
						</p>
					)}
					<div className="sm:col-span-2">
						<Button
							type="submit"
							disabled={create.isPending || update.isPending}
						>
							{create.isPending || update.isPending
								? "Salvando..."
								: "Salvar produto"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
