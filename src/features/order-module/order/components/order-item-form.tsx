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
import {
	useCreateOrderItem,
	useDeleteOrderItem,
	useUpdateOrderItem,
} from "../../order-item/order-item-hook";
import { orderItemCreateSchema } from "../../order-item/order-item-schema";
import type { OrderItemCreateForm } from "../../order-item/order-item-type";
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
	const [values, setValues] = useState<OrderItemCreateForm>({
		orderForeignId: order.id,
		productCode: "",
		sellingPrice: 0,
		discount: 0,
		quantity: 1,
	});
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
				setValues({
					orderForeignId: order.id,
					productCode: "",
					sellingPrice: 0,
					discount: 0,
					quantity: 1,
				});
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
			setValues({
				orderForeignId: order.id,
				productCode: "",
				sellingPrice: 0,
				discount: 0,
				quantity: 1,
			});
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
									["sellingPrice", "Preço de venda"],
									["discount", "Desconto"],
									["quantity", "Quantidade"],
								] as const
							).map(([key, label]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`order-item-${key}`}>{label}</FieldLabel>
									<Input
										id={`order-item-${key}`}
										type="number"
										step="0.01"
										min="0"
										required
										value={values[key]}
										onChange={(e) =>
											setValues((current) => ({
												...current,
												[key]: Number(e.target.value),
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
							orderForeignId: order.id,
							productCode: item.product.code,
							sellingPrice: item.sellingPrice,
							discount: item.discount,
							quantity: item.quantity,
						});
					}}
				/>
			</CardContent>
		</Card>
	);
}
