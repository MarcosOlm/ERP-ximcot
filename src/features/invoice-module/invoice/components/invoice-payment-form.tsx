import { type FormEvent, useEffect, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import {
	useCreatePayment,
	useUpdatePayment,
} from "#/features/cashier-module/payment/payment-hook";
import { paymentCreateSchema } from "#/features/cashier-module/payment/payment-schema";
import { getPayment } from "#/features/cashier-module/payment/payment-service";
import type { Payment } from "#/features/cashier-module/payment/payment-type";
import {
	type Installment,
	makeInstallments,
	PaymentInstallmentsTable,
} from "#/features/cashier-module/payment-item/components/payment-installments-table";
import { PaymentItemForm } from "#/features/cashier-module/payment-item/components/payment-item-form";
import { useCreatePaymentItem } from "#/features/cashier-module/payment-item/payment-item-hook";
import type { Invoice } from "../invoice-type";

type Props = {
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
	methods,
	onSaved,
}: Props) {
	const totalCents = Math.round(
		(payment?.totalValue ??
			invoice.invoiceItems.reduce(
				(sum, item) => sum + item.quantity * item.unitPrice,
				0,
			)) * 100,
	);
	const totalValue = totalCents / 100;
	const defaultPaymentMethodId = methods[0]?.id ?? "";
	const [bankAccountForeignId, setBankAccountForeignId] = useState(
		payment?.bankAccountForeignId ?? "",
	);
	const [count, setCount] = useState(1);
	const [installments, setInstallments] = useState<Installment[]>(() =>
		makeInstallments(totalCents, 1, defaultPaymentMethodId),
	);
	const [error, setError] = useState("");
	const [createdId, setCreatedId] = useState<string | null>(null);
	const [savedItemIds, setSavedItemIds] = useState<string[]>([]);
	const [saving, setSaving] = useState(false);
	const create = useCreatePayment();
	const update = useUpdatePayment();
	const createItem = useCreatePaymentItem();
	useEffect(() => {
		if (createdId) return;
		setCount(1);
		setSavedItemIds([]);
		setInstallments(makeInstallments(totalCents, 1, defaultPaymentMethodId));
	}, [createdId, defaultPaymentMethodId, totalCents]);

	function changeCount(next: number) {
		if (!Number.isInteger(next) || next < 1 || next > 120) return;
		setCount(next);
		setInstallments(
			makeInstallments(
				totalCents,
				next,
				installments[0]?.methodId ?? defaultPaymentMethodId,
			),
		);
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = paymentCreateSchema.safeParse({
			totalValue,
			bankAccountForeignId,
			cashierSessionForeignId: payment?.cashierSessionForeignId ?? null,
			invoiceForeignId: invoice.id,
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		if (!payment && installments.some((item) => !item.methodId || !item.date)) {
			setError("Informe o tipo e a data de todas as parcelas.");
			return;
		}
		setSaving(true);
		try {
			if (payment) {
				await update.mutateAsync({
					input: parsed.data,
					identity: { id: payment.id },
				});
				await onSaved(await getPayment(payment.id));
			} else {
				const id = createdId ?? (await create.mutateAsync(parsed.data)).id;
				setCreatedId(id);
				const pendingItems = installments.filter(
					(item) => !savedItemIds.includes(item.id),
				);
				const results = await Promise.allSettled(
					pendingItems.map((item) =>
						createItem.mutateAsync({
							paymentForeignId: id,
							paymentMethodForeignId: item.methodId,
							paymentDate: item.date,
							installmentPrice: item.value,
							isPaid: "false",
						}),
					),
				);
				const succeededIds = pendingItems
					.filter((_, index) => results[index].status === "fulfilled")
					.map((item) => item.id);
				if (succeededIds.length)
					setSavedItemIds((current) => [...current, ...succeededIds]);
				if (results.some((result) => result.status === "rejected")) {
					setError(
						"Algumas parcelas não foram salvas. Tente novamente para enviar somente as pendentes.",
					);
					return;
				}
				await onSaved(await getPayment(id));
			}
			setError("");
		} catch {
			setError("Não foi possível salvar o pagamento. Tente novamente.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<section className="grid gap-lg">
			<Card className="m-0 rounded">
				<CardContent>
					<form onSubmit={submit} className="grid gap-md">
						<FieldSet>
							<FieldLegend>Pagamento</FieldLegend>
							<FieldGroup className="grid gap-md sm:grid-cols-3">
								<Field className="grid gap-1">
									<FieldLabel htmlFor="payment-account">
										Conta bancária
									</FieldLabel>
									<SelectCombobox
										id="payment-account"
										required
										disabled={Boolean(createdId)}
										value={bankAccountForeignId}
										onChange={(e) => setBankAccountForeignId(e.target.value)}
									>
										<option value="">Selecione</option>
										{accounts.map((item) => (
											<option key={item.id} value={item.id}>
												{item.bank}
											</option>
										))}
									</SelectCombobox>
								</Field>
								<Field className="grid gap-1">
									<FieldLabel htmlFor="payment-total">Valor total</FieldLabel>
									<Input
										id="payment-total"
										value={totalValue.toFixed(2)}
										readOnly
									/>
								</Field>
								{!payment && (
									<Field className="grid gap-1">
										<FieldLabel htmlFor="payment-count">Parcelas</FieldLabel>
										<Input
											id="payment-count"
											type="number"
											min={1}
											max={120}
											required
											value={count}
											disabled={Boolean(createdId)}
											onChange={(e) => changeCount(Number(e.target.value))}
										/>
									</Field>
								)}
							</FieldGroup>
						</FieldSet>
						{!payment && (
							<PaymentInstallmentsTable
								items={installments}
								methods={methods}
								totalCents={totalCents}
								disabled={saving || Boolean(createdId)}
								onChange={setInstallments}
							/>
						)}
						{error && <FieldError>{error}</FieldError>}
						<Button type="submit" disabled={saving}>
							{saving
								? "Salvando..."
								: payment
									? "Salvar pagamento"
									: "Cadastrar pagamento"}
						</Button>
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
