import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import {
	useCreateOrderItem,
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
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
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
					<h2 className="sm:col-span-2 text-lg font-medium">
						Itens do orçamento
					</h2>
					<label className="grid gap-1">
						Produto
						<select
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
						</select>
					</label>
					{(
						[
							["sellingPrice", "Preço de venda"],
							["discount", "Desconto"],
							["quantity", "Quantidade"],
						] as const
					).map(([key, label]) => (
						<label
							key={key}
							htmlFor={`order-item-${key}`}
							className="grid gap-1"
						>
							{label}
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
						</label>
					))}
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
							{editingId ? "Salvar item" : "Adicionar item"}
						</Button>
					</div>
				</form>
				<CreateOrderDataTable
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
