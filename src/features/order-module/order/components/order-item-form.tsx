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
	useCreateOrderItem,
	useDeleteOrderItem,
	useUpdateOrderItem,
} from "../../order-item/order-item-hook";
import { orderItemCreateSchema } from "../../order-item/order-item-schema";
import type { Order } from "../order-type";
import { CreateOrderDataTable } from "./order-items-data-table";
export function OrderItemForm({
	order,
	products,
	onSaved,
}: {
	order: Order;
	products: { id: string; code: string; description: string }[];
	onSaved: () => Promise<void>;
}) {
	const initial = {
		productCode: "",
		sellingPrice: "",
		discount: "",
		quantity: "",
	};
	const [values, setValues] = useState(initial);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [error, setError] = useState("");
	const create = useCreateOrderItem();
	const update = useUpdateOrderItem();
	const remove = useDeleteOrderItem();
	const busy = create.isPending || update.isPending || remove.isPending;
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
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;
		const parsed = orderItemCreateSchema.safeParse({
			...values,
			orderForeignId: order.id,
			sellingPrice: parseNumericInput(values.sellingPrice),
			discount: parseNumericInput(values.discount),
			quantity: parseNumericInput(values.quantity),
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
			setValues(initial);
			setEditingId(null);
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível salvar o item.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet disabled={busy} className="sm:col-span-2">
						<FieldLegend>Itens do pedido</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="order-item-form-1">Produto</FieldLabel>
								<SelectCombobox
									id="order-item-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={values.productCode}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											productCode: e.target.value,
										}))
									}
								>
									<option value="">Selecione</option>
									{products.map((item) => (
										<option key={item.id} value={item.code}>
											{item.code} — {item.description}
										</option>
									))}
								</SelectCombobox>
							</Field>
							{(
								[
									["sellingPrice", "Preço de venda", "Ex.: 29,90"],
									["discount", "Desconto", "Ex.: 0,00"],
									["quantity", "Quantidade", "Ex.: 1"],
								] as const
							).map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`order-item-${key}`}>{label}</FieldLabel>
									<NumericInput
										id={`order-item-${key}`}
										placeholder={placeholder}
										decimal
										required
										value={values[key]}
										onChange={(e) =>
											setValues((current) => ({
												...current,
												[key]: e.target.value,
											}))
										}
									/>
								</Field>
							))}
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button type="submit" disabled={busy}>
									{editingId ? "Salvar item" : "Adicionar item"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
				<CreateOrderDataTable
					disabled={busy}
					onDelete={(item) => {
						if (item.id) void deleteItem(item.id);
					}}
					items={order.orderItems}
					onEdit={(item) => {
						setEditingId(item.id ?? null);
						setValues({
							productCode: item.product.code,
							sellingPrice: String(item.sellingPrice),
							discount: String(item.discount),
							quantity: String(item.quantity),
						});
					}}
				/>
			</CardContent>
		</Card>
	);
}
