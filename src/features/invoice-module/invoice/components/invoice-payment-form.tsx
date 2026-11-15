import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import {
	useCreatePayment,
	useUpdatePayment,
} from "#/features/cashier-module/payment/payment-hook";
import { paymentCreateSchema } from "#/features/cashier-module/payment/payment-schema";
import type {
	Payment,
	PaymentCreateForm,
} from "#/features/cashier-module/payment/payment-type";
import { getPayment } from "#/features/cashier-module/payment/payment-service";
import { PaymentItemForm } from "#/features/cashier-module/payment-item/components/payment-item-form";
import type { Invoice } from "../invoice-type";
type Props = {
	branches: { id: string; name: string }[];
	invoice: Invoice;
	payment?: Payment;
	accounts: { id: string; bank: string }[];
	users: { id: string; username: string }[];
	methods: { id: string; method: string }[];
	onSaved: (payment: Payment) => Promise<void>;
};
export function InvoicePaymentForm({
	invoice,
	payment,
	accounts,
	users,
	methods,
	branches,
	onSaved,
}: Props) {
	const [values, setValues] = useState<PaymentCreateForm>({
		instant: payment?.instant ?? new Date().toISOString().slice(0, 10),
		totalValue:
			payment?.totalValue ??
			invoice.invoiceItems.reduce(
				(sum, item) => sum + item.quantity * item.unitPrice,
				0,
			),
		bankAccountForeignId: payment?.bankAccountForeignId ?? "",
		cashierSessionForeignId: payment?.cashierSessionForeignId ?? null,
		invoiceForeignId: invoice.id,
		branchForeignId: invoice.branchForeignId ?? "",
		userForeignId: "",
	});
	const [error, setError] = useState("");
	const create = useCreatePayment();
	const update = useUpdatePayment();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = paymentCreateSchema.safeParse({
			...values,
			invoiceForeignId: invoice.id,
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			const saved = payment
				? await update.mutateAsync({
						input: parsed.data,
						identity: { id: payment.id },
					})
				: await create.mutateAsync(parsed.data);
			setError("");
			await onSaved(saved);
		} catch {
			setError("Não foi possível salvar o pagamento.");
		}
	}
	return (
		<section className="grid gap-lg">
			<Card className="m-0 rounded">
				<CardContent>
					<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
						<h2 className="sm:col-span-2 text-lg font-medium">Pagamento</h2>
						<label htmlFor="payment-instant" className="grid gap-1">
							Data
							<Input
								id="payment-instant"
								type="date"
								required
								value={values.instant.slice(0, 10)}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										instant: e.target.value,
									}))
								}
							/>
						</label>
						<label htmlFor="payment-total" className="grid gap-1">
							Valor total
							<Input
								id="payment-total"
								type="number"
								step="0.01"
								min="0"
								required
								value={values.totalValue}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										totalValue: Number(e.target.value),
									}))
								}
							/>
						</label>
						<label className="grid gap-1">
							Filial
							<select
								required
								className="h-9 rounded border border-input bg-background px-3"
								value={values.branchForeignId}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										branchForeignId: e.target.value,
									}))
								}
							>
								<option value="">Selecione</option>
								{branches.map((item) => (
									<option key={item.id} value={item.id}>
										{item.name}
									</option>
								))}
							</select>
						</label>
						<label className="grid gap-1">
							Conta bancária
							<select
								required
								className="h-9 rounded border border-input bg-background px-3"
								value={values.bankAccountForeignId}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										bankAccountForeignId: e.target.value,
									}))
								}
							>
								<option value="">Selecione</option>
								{accounts.map((item) => (
									<option key={item.id} value={item.id}>
										{item.bank}
									</option>
								))}
							</select>
						</label>
						<label className="grid gap-1">
							Usuário
							<select
								required
								className="h-9 rounded border border-input bg-background px-3"
								value={values.userForeignId}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										userForeignId: e.target.value,
									}))
								}
							>
								<option value="">Selecione</option>
								{users.map((item) => (
									<option key={item.id} value={item.id}>
										{item.username}
									</option>
								))}
							</select>
						</label>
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
									: payment
										? "Salvar pagamento"
										: "Cadastrar pagamento"}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
			{payment && (
				<PaymentItemForm
					payment={payment}
					methods={methods}
					onSaved={async () => onSaved(await getPayment(payment.id))}
				/>
			)}
		</section>
	);
}
