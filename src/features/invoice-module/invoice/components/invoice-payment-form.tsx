import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogTitle,
} from "#/components/ui/dialog";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { NumericInput } from "#/components/ui/numeric-input";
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
	removeInstallment,
} from "#/features/cashier-module/payment-item/components/payment-installments-table";
import {
	useCreatePaymentItem,
	useDeletePaymentItem,
	useUpdatePaymentItem,
} from "#/features/cashier-module/payment-item/payment-item-hook";
import { dateSchema } from "#/lib/field-validation";
import type { Invoice } from "../invoice-type";

type Props = {
	invoice?: Invoice;
	totalAmount?: number;
	prepareInvoice?: () => Promise<string>;
	submitLabel?: string;
	confirmation?: string;
	disabled?: boolean;
	payment?: Payment;
	accounts: { id: string; bank: string }[];
	users: { id: string; username: string }[];
	methods: { id: string; method: string }[];
	onSaved: (payment: Payment) => Promise<void>;
};

export function InvoicePaymentForm({
	invoice,
	totalAmount,
	prepareInvoice,
	submitLabel,
	confirmation,
	disabled = false,
	payment,
	accounts,
	methods,
	onSaved,
}: Props) {
	const totalCents = Math.round(
		(payment?.totalValue ??
			totalAmount ??
			invoice?.invoiceItems.reduce(
				(sum, item) => sum + item.quantity * item.unitPrice,
				0,
			) ??
			0) * 100,
	);
	const totalValue = totalCents / 100;
	const defaultPaymentMethodId = methods[0]?.id ?? "";
	const [bankAccountForeignId, setBankAccountForeignId] = useState(
		payment?.bankAccountForeignId ?? "",
	);
	const [count, setCount] = useState(
		payment ? String(Math.max(1, payment.paymentItems.length)) : "",
	);
	const [installments, setInstallments] = useState<Installment[]>(() =>
		makeInstallments(totalCents, 1, defaultPaymentMethodId),
	);
	const minimumCount = Math.max(
		1,
		installments.filter((item) =>
			payment?.paymentItems.some((saved) => saved.id === item.id),
		).length,
	);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const savingRef = useRef(false);
	const invoiceIdRef = useRef(invoice?.id);
	const [error, setError] = useState("");
	const [createdId, setCreatedId] = useState<string | null>(null);
	const [savedItemIds, setSavedItemIds] = useState<string[]>([]);
	const [saving, setSaving] = useState(false);
	const create = useCreatePayment();
	const update = useUpdatePayment();
	const createItem = useCreatePaymentItem();
	const updateItem = useUpdatePaymentItem();
	const removeItem = useDeletePaymentItem();
	async function deleteInstallment(item: Installment) {
		if (
			savingRef.current ||
			saving ||
			disabled ||
			removeItem.isPending ||
			createdId ||
			savedItemIds.length
		)
			return;
		savingRef.current = true;
		setSaving(true);
		try {
			if (payment?.paymentItems.some((saved) => saved.id === item.id)) {
				await removeItem.mutateAsync(item.id);
			}
			const rows = removeInstallment(installments, item.id, totalCents);
			setInstallments(rows);
			setCount(rows.length ? String(rows.length) : "");
			setError("");
		} catch {
			setError("Não foi possível excluir a parcela. Tente novamente.");
		} finally {
			setSaving(false);
			savingRef.current = false;
		}
	}
	useEffect(() => {
		if (payment) {
			setBankAccountForeignId(payment.bankAccountForeignId);
			setCreatedId(null);
			setSavedItemIds([]);
			const rows = payment.paymentItems.map((item) => ({
				id: item.id,
				value: item.installmentPrice,
				date: item.paymentDate.slice(0, 10),
				methodId: item.paymentMethodForeignId,
				isPaid: item.isPaid,
				fixed: false,
			}));
			const remaining =
				totalCents -
				rows.reduce((sum, item) => sum + Math.round(item.value * 100), 0);
			const pending =
				remaining > 0 || !rows.length
					? makeInstallments(Math.max(0, remaining), 1, defaultPaymentMethodId)
					: [];
			setCount(String(rows.length + pending.length));
			setInstallments([...rows, ...pending]);
			return;
		}
		if (createdId) return;
		setCount("");
		setSavedItemIds([]);
		setInstallments(makeInstallments(totalCents, 1, defaultPaymentMethodId));
	}, [payment, createdId, defaultPaymentMethodId, totalCents]);

	function changeCount(value: string) {
		setCount(value);
		const next = Number(value);
		if (!Number.isInteger(next) || next < minimumCount || next > 120) return;
		const rows = makeInstallments(
			totalCents,
			next,
			installments[0]?.methodId ?? defaultPaymentMethodId,
		);
		setInstallments(
			rows.map((row, index) => {
				const existing = installments[index];
				return existing &&
					payment?.paymentItems.some((item) => item.id === existing.id)
					? { ...existing, value: row.value, fixed: false }
					: row;
			}),
		);
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		await save(Boolean(confirmation));
	}
	async function save(confirmFirst = false) {
		if (savingRef.current || disabled) return;
		const parsed = paymentCreateSchema.safeParse({
			totalValue,
			bankAccountForeignId,
			cashierSessionForeignId: payment?.cashierSessionForeignId ?? null,
			invoiceForeignId:
				invoiceIdRef.current ?? (prepareInvoice ? "pending" : ""),
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		if (!installments.length) {
			setError("Informe a quantidade para gerar parcelas.");
			return;
		}
		if (
			installments.some(
				(item) => !item.methodId || !dateSchema.safeParse(item.date).success,
			)
		) {
			setError("Informe o tipo e a data de todas as parcelas.");
			return;
		}
		if (
			installments.some(
				(item) => !Number.isFinite(item.value) || item.value < 0,
			) ||
			installments.reduce(
				(sum, item) => sum + Math.round(item.value * 100),
				0,
			) !== totalCents
		) {
			setError("A soma das parcelas deve corresponder ao total.");
			return;
		}
		if (confirmFirst) {
			setError("");
			setConfirmOpen(true);
			return;
		}
		setConfirmOpen(false);
		savingRef.current = true;
		setSaving(true);
		try {
			if (!invoiceIdRef.current && prepareInvoice)
				invoiceIdRef.current = await prepareInvoice();
			parsed.data.invoiceForeignId =
				invoiceIdRef.current ?? parsed.data.invoiceForeignId;
			let id = payment?.id ?? createdId;
			if (payment) {
				await update.mutateAsync({
					input: parsed.data,
					identity: { id: payment.id },
				});
			} else if (!id) {
				id = (await create.mutateAsync(parsed.data)).id;
				setCreatedId(id);
			}
			if (!id) return;
			const paymentId = id;
			const pendingItems = installments.filter(
				(item) => !savedItemIds.includes(item.id),
			);
			const results = await Promise.allSettled(
				pendingItems.map((item) => {
					const input = {
						paymentForeignId: paymentId,
						paymentMethodForeignId: item.methodId,
						paymentDate: item.date,
						installmentPrice: item.value,
						isPaid: item.isPaid ?? "false",
					};
					return payment?.paymentItems.some((saved) => saved.id === item.id)
						? updateItem.mutateAsync({ input, identity: { id: item.id } })
						: createItem.mutateAsync(input);
				}),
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
			await onSaved(await getPayment(paymentId));
			setError("");
		} catch {
			setError(
				prepareInvoice && invoiceIdRef.current
					? "Nota criada. Não foi possível concluir o pagamento. Tente novamente para continuar."
					: prepareInvoice
						? "Não foi possível faturar. Confira se há um caixa aberto e tente novamente."
						: "Não foi possível salvar o pagamento. Tente novamente.",
			);
		} finally {
			setSaving(false);
			savingRef.current = false;
		}
	}

	return (
		<section className="grid gap-lg">
			<Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
				<DialogContent className="max-w-2xl">
					<DialogTitle className="min-w-0 break-words text-lg font-medium">
						Confirmar faturamento
					</DialogTitle>
					<DialogDescription className="min-w-0 break-words [overflow-wrap:anywhere]">
						{confirmation}
					</DialogDescription>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							className="min-w-0 whitespace-normal"
							onClick={() => setConfirmOpen(false)}
						>
							Cancelar
						</Button>
						<Button
							type="button"
							className="min-w-0 whitespace-normal"
							disabled={saving || disabled}
							onClick={() => void save()}
						>
							Confirmar e faturar
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Card className="m-0 rounded">
				<CardContent>
					<form onSubmit={submit} className="grid gap-md">
						<FieldSet disabled={saving || disabled}>
							<FieldLegend>Pagamento</FieldLegend>
							<FieldGroup className="grid gap-md sm:grid-cols-3">
								<Field className="grid gap-1">
									<FieldLabel htmlFor="payment-account">
										Conta bancária
									</FieldLabel>
									<SelectCombobox
										id="payment-account"
										required
										disabled={Boolean(createdId) || savedItemIds.length > 0}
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
								<Field className="grid gap-1">
									<FieldLabel htmlFor="payment-count">Parcelas</FieldLabel>
									<NumericInput
										id="payment-count"
										min={minimumCount}
										max={120}
										placeholder={
											installments.length
												? `Atual: ${installments.length}`
												: "Ex.: 2"
										}
										required={!installments.length}
										value={count}
										disabled={Boolean(createdId) || savedItemIds.length > 0}
										onChange={(e) => changeCount(e.target.value)}
									/>
								</Field>
							</FieldGroup>
						</FieldSet>
						<PaymentInstallmentsTable
							items={installments}
							methods={methods}
							totalCents={totalCents}
							disabled={
								saving ||
								disabled ||
								Boolean(createdId) ||
								savedItemIds.length > 0
							}
							showStatus={Boolean(payment)}
							onDelete={(item) => void deleteInstallment(item)}
							onChange={setInstallments}
						/>
						{error && <FieldError>{error}</FieldError>}
						<Button type="submit" disabled={saving || disabled}>
							{saving
								? "Salvando..."
								: payment
									? "Salvar pagamento"
									: (submitLabel ?? "Cadastrar pagamento")}
						</Button>
					</form>
				</CardContent>
			</Card>
		</section>
	);
}
