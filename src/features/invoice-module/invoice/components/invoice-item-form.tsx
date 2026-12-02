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
import { NumericInput } from "#/components/ui/numeric-input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { parseNumericInput } from "#/lib/field-validation";
import {
	useCreateInvoiceItem,
	useDeleteInvoiceItem,
	useUpdateInvoiceItem,
} from "../../invoice-item/invoice-item-hook";
import { invoiceItemCreateSchema } from "../../invoice-item/invoice-item-schema";
import type { Invoice } from "../invoice-type";
import { CreateInvoicesDataTable } from "./create-invoice-data-table";

type Props = {
	invoice: Invoice;
	products: { id: string; code: string; description: string }[];
	deposits: { id: string; name: string }[];
	onSaved: () => Promise<void>;
};
export function InvoiceItemForm({
	invoice,
	products,
	deposits,
	onSaved,
}: Props) {
	const initial = {
		productForeignId: "",
		depositForeignId: "",
		quantity: "",
		unitPrice: "",
		icms: "",
		ipi: "",
	};
	const [values, setValues] = useState(initial);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [error, setError] = useState("");
	const create = useCreateInvoiceItem();
	const update = useUpdateInvoiceItem();
	const remove = useDeleteInvoiceItem();
	const busy = create.isPending || update.isPending || remove.isPending;
	const change = (key: keyof typeof values, value: string) =>
		setValues((current) => ({ ...current, [key]: value }));
	async function deleteItem(id: string) {
		if (busy) return;
		try {
			await remove.mutateAsync(id);
			if (editingId === id) {
				setEditingId(null);
				setValues(initial);
			}
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível excluir o item. Tente novamente.");
		}
	}
	async function submit(event: FormEvent) {
		event.preventDefault();
		if (busy) return;
		const parsed = invoiceItemCreateSchema.safeParse({
			...values,
			invoiceForeignId: invoice.id,
			quantity: parseNumericInput(values.quantity),
			unitPrice: parseNumericInput(values.unitPrice),
			icms: parseNumericInput(values.icms),
			ipi: parseNumericInput(values.ipi),
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (editingId)
				await update.mutateAsync({
					input: parsed.data,
					identity: { id: editingId },
				});
			else await create.mutateAsync(parsed.data);
			setEditingId(null);
			setValues(initial);
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível salvar o item.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-3">
					<FieldSet disabled={busy} className="sm:col-span-2">
						<FieldLegend>Itens do lançamento</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-item-form-1">Produto</FieldLabel>
								<SelectCombobox
									id="invoice-item-form-1"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.productForeignId}
									onChange={(e) => change("productForeignId", e.target.value)}
								>
									<option value="">Selecione</option>
									{products.map((item) => (
										<option key={item.id} value={item.id}>
											{item.code} — {item.description}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-item-form-2">Depósito</FieldLabel>
								<SelectCombobox
									id="invoice-item-form-2"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.depositForeignId}
									onChange={(e) => change("depositForeignId", e.target.value)}
								>
									<option value="">Selecione</option>
									{deposits.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							{(
								[
									["quantity", "Quantidade", "Ex.: 1"],
									["unitPrice", "Preço unitário", "Ex.: 29,90"],
									["icms", "ICMS", "Ex.: 0,00"],
									["ipi", "IPI", "Ex.: 0,00"],
								] as const
							).map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`item-${key}`}>{label}</FieldLabel>
									<NumericInput
										id={`item-${key}`}
										placeholder={placeholder}
										decimal
										required
										value={values[key]}
										onChange={(e) => change(key, e.target.value)}
									/>
								</Field>
							))}
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-3">
								<Button type="submit" disabled={busy}>
									{editingId ? "Salvar item" : "Adicionar item"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
				<CreateInvoicesDataTable
					disabled={busy}
					onDelete={(item) => {
						if (item.id) void deleteItem(item.id);
					}}
					items={invoice.invoiceItems}
					onEdit={(item) => {
						setEditingId(item.id);
						setValues({
							productForeignId: item.product.id,
							depositForeignId: item.deposit.id,
							quantity: String(item.quantity),
							unitPrice: String(item.unitPrice),
							icms: String(item.icms),
							ipi: String(item.ipi),
						});
					}}
				/>
			</CardContent>
		</Card>
	);
}
