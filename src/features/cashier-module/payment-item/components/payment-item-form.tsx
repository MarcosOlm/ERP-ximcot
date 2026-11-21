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
import type { Payment } from "../../payment/payment-type";
import {
	useCreatePaymentItem,
	useUpdatePaymentItem,
} from "../payment-item-hook";
import { paymentItemCreateSchema } from "../payment-item-schema";
export function PaymentItemForm({
	payment,
	methods,
	onSaved,
}: {
	payment: Payment;
	methods: { id: string; method: string }[];
	onSaved: () => Promise<void>;
}) {
	const [values, setValues] = useState({
		paymentForeignId: payment.id,
		paymentMethodForeignId: "",
		paymentDate: new Date().toISOString().slice(0, 10),
		installmentPrice: payment.totalValue,
		isPaid: "false",
	});
	const [editingId, setEditingId] = useState<string | null>(null);
	const [error, setError] = useState("");
	const create = useCreatePaymentItem();
	const update = useUpdatePaymentItem();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = paymentItemCreateSchema.safeParse({
			...values,
			paymentForeignId: payment.id,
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
			setError("");
			setEditingId(null);
			setValues({
				paymentForeignId: payment.id,
				paymentMethodForeignId: "",
				paymentDate: new Date().toISOString().slice(0, 10),
				installmentPrice: payment.totalValue,
				isPaid: "false",
			});
			await onSaved();
		} catch {
			setError("Não foi possível salvar a parcela.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Parcelas</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="payment-item-form-1">
									Forma de pagamento
								</FieldLabel>
								<SelectCombobox
									id="payment-item-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={values.paymentMethodForeignId}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											paymentMethodForeignId: e.target.value,
										}))
									}
								>
									<option value="">Selecione</option>
									{methods.map((item) => (
										<option key={item.id} value={item.id}>
											{item.method}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="installment-date">Vencimento</FieldLabel>
								<Input
									id="installment-date"
									type="date"
									required
									value={values.paymentDate}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											paymentDate: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="installment-value">Valor</FieldLabel>
								<Input
									id="installment-value"
									type="number"
									step="0.01"
									min="0"
									required
									value={values.installmentPrice}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											installmentPrice: Number(e.target.value),
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="payment-item-form-2">Situação</FieldLabel>
								<SelectCombobox
									id="payment-item-form-2"
									className="h-9 rounded border border-input bg-background px-3"
									value={values.isPaid}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											isPaid: e.target.value,
										}))
									}
								>
									<option value="false">Pendente</option>
									<option value="true">Pago</option>
								</SelectCombobox>
							</Field>
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button
									type="submit"
									disabled={create.isPending || update.isPending}
								>
									{editingId ? "Salvar parcela" : "Adicionar parcela"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
				<ul className="grid gap-sm">
					{payment.paymentItems.map((item) => (
						<li
							key={item.id}
							className="flex items-center justify-between border-b py-sm"
						>
							<span>
								{item.paymentDate} ·{" "}
								{item.installmentPrice.toLocaleString("pt-BR", {
									style: "currency",
									currency: "BRL",
								})}{" "}
								· {item.isPaid === "true" ? "Pago" : "Pendente"}
							</span>
							<Button
								variant="outline"
								type="button"
								onClick={() => {
									setEditingId(item.id);
									setValues({
										paymentForeignId: payment.id,
										paymentMethodForeignId: item.paymentMethodForeignId,
										paymentDate: item.paymentDate.slice(0, 10),
										installmentPrice: item.installmentPrice,
										isPaid: item.isPaid,
									});
								}}
							>
								Alterar
							</Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
