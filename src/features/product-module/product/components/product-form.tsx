import { type FormEvent, useEffect, useRef, useState } from "react";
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
import { Switch } from "#/components/ui/switch";
import { useCreateProduct, useUpdateProduct } from "../product-hook";
import { productCreateSchema, productUpdateSchema } from "../product-schema";
import type {
	Product,
	ProductCreateForm,
	ProductUpdateForm,
} from "../product-type";

type Choice = { id: string; name: string };
type Props = {
	initialCode?: string;
	product?: Product;
	partners: Choice[];
	types: { id: string; type: string }[];
	onSaved: (product: Product) => void;
	onFailed: () => void;
	registerSubmit: (submit: (() => Promise<void>) | null) => void;
};
export function ProductForm({
	product,
	initialCode,
	partners,
	types,
	onSaved,
	onFailed,
	registerSubmit,
}: Props) {
	const formRef = useRef<HTMLFormElement>(null);
	const submitRef = useRef<() => Promise<boolean>>(async () => false);
	useEffect(() => {
		registerSubmit(async () => {
			if (!formRef.current?.reportValidity())
				throw new Error("Campos obrigatórios");
			if (!(await submitRef.current()))
				throw new Error("Não foi possível salvar o produto");
		});
		return () => registerSubmit(null);
	}, [registerSubmit]);
	const create = useCreateProduct();
	const update = useUpdateProduct();
	const [values, setValues] = useState<ProductUpdateForm>(() => ({
		code: product?.code ?? initialCode ?? "",
		description: product?.description ?? "",
		manufactorCode: product?.manufactorCode ?? "",
		brand: product?.brand ?? null,
		observation: product?.observation ?? null,
		ncm: product?.ncm ?? "",
		manufactorForeignId: product?.manufactorForeignId ?? "",
		productTypeForeignId: product?.productTypeForeignId ?? "",
		isEnable: product?.isEnable ?? true,
	}));
	const [error, setError] = useState("");
	const change = (
		key: keyof ProductUpdateForm,
		value: string | boolean | null,
	) => setValues((current) => ({ ...current, [key]: value }));
	async function submitValues(): Promise<boolean> {
		const parsed = (
			product ? productUpdateSchema : productCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			onFailed();
			return false;
		}
		try {
			const saved = product
				? await update.mutateAsync({
						input: parsed.data as ProductUpdateForm,
						identity: { id: product.id },
					})
				: await create.mutateAsync(parsed.data as ProductCreateForm);
			setError("");
			onSaved(saved);
			return true;
		} catch {
			setError("Não foi possível salvar o produto.");
			onFailed();
			return false;
		}
	}
	submitRef.current = submitValues;
	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		void submitValues();
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form
					ref={formRef}
					onSubmit={submit}
					className="grid gap-md sm:grid-cols-2"
				>
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Informações do produto</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							{(
								[
									["code", "Código", "Código interno do produto"],
									["description", "Descrição", "Nome ou descrição do produto"],
									[
										"manufactorCode",
										"Referência do fabricante",
										"Código do fabricante",
									],
									["ncm", "NCM", "Ex.: 84713012"],
								] as const
							).map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`product-${key}`}>{label}</FieldLabel>
									<Input
										id={`product-${key}`}
										placeholder={placeholder}
										required
										value={values[key]}
										onChange={(e) => change(key, e.target.value)}
									/>
								</Field>
							))}
							{(
								[
									["brand", "Marca", "Marca do produto"],
									["observation", "Observação", "Informações adicionais"],
								] as const
							).map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`product-${key}`}>{label}</FieldLabel>
									<Input
										id={`product-${key}`}
										placeholder={placeholder}
										value={values[key] ?? ""}
										onChange={(e) => change(key, e.target.value || null)}
									/>
								</Field>
							))}
							<Field className="grid gap-1">
								<FieldLabel htmlFor="product-form-1">Fabricante</FieldLabel>
								<SelectCombobox
									id="product-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={values.manufactorForeignId}
									onChange={(e) =>
										change("manufactorForeignId", e.target.value)
									}
								>
									<option value="">Selecione</option>
									{partners.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="product-form-2">
									Tipo de produto
								</FieldLabel>
								<SelectCombobox
									id="product-form-2"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={values.productTypeForeignId}
									onChange={(e) =>
										change("productTypeForeignId", e.target.value)
									}
								>
									<option value="">Selecione</option>
									{types.map((item) => (
										<option key={item.id} value={item.id}>
											{item.type}
										</option>
									))}
								</SelectCombobox>
							</Field>
							{product && (
								<Field
									className="flex items-center gap-sm"
									orientation="horizontal"
								>
									<Switch
										id="product-form-switch-1"
										checked={values.isEnable}
										onCheckedChange={(checked) => change("isEnable", checked)}
									/>
									<FieldLabel htmlFor="product-form-switch-1">Ativo</FieldLabel>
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
										: "Salvar produto"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
