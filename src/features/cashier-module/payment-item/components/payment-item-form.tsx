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
import { dateSchema } from "#/lib/field-validation";
import type { Payment } from "../../payment/payment-type";
import {
	useCreatePaymentItem,
	useDeletePaymentItem,
	useUpdatePaymentItem,
} from "../payment-item-hook";
import { paymentItemUpdateSchema } from "../payment-item-schema";
import {
	type Installment,
	makeInstallments,
	PaymentInstallmentsTable,
	removeInstallment,
} from "./payment-installments-table";
import { PaymentItemsDataTable } from "./payment-items-data-table";

export function PaymentItemForm({
	payment,
	methods,
	onSaved,
}: {
	payment: Payment;
	methods: { id: string; method: string }[];
	onSaved: () => Promise<void>;
}) {
	const remainingCents = Math.max(
		0,
		Math.round(payment.totalValue * 100) -
			payment.paymentItems.reduce(
				(sum, item) => sum + Math.round(item.installmentPrice * 100),
				0,
			),
	);
	const [count, setCount] = useState(1);
	const [installments, setInstallments] = useState<Installment[]>(() =>
		makeInstallments(remainingCents, 1, methods[0]?.id ?? ""),
	);
	const [savedItems, setSavedItems] = useState(0);
	const [saving, setSaving] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [editValues, setEditValues] = useState({
		paymentMethodForeignId: "",
		paymentDate: "",
		installmentPrice: 0,
		isPaid: "false",
	});
	const [batchError, setBatchError] = useState("");
	const [editError, setEditError] = useState("");
	const create = useCreatePaymentItem();
	const update = useUpdatePaymentItem();
	const remove = useDeletePaymentItem();
	const busy = saving || update.isPending || remove.isPending;
	const [deleteError, setDeleteError] = useState("");
	async function deleteItem(id: string) {
		if (busy) return;
		try {
			await remove.mutateAsync(id);
			if (editingId === id) setEditingId(null);
			setDeleteError("");
			await onSaved();
		} catch {
			setDeleteError("Não foi possível excluir a parcela. Tente novamente.");
		}
	}
	useEffect(() => {
		setCount(1);
		setSavedItems(0);
		setInstallments(makeInstallments(remainingCents, 1, methods[0]?.id ?? ""));
		setBatchError("");
	}, [remainingCents, methods[0]?.id]);

	function changeCount(next: number) {
		if (!Number.isInteger(next) || next < 1 || next > 120) return;
		setCount(next);
		setInstallments(
			makeInstallments(
				remainingCents,
				next,
				installments[0]?.methodId ?? methods[0]?.id ?? "",
			),
		);
	}

	async function createInstallments(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;
		if (!installments.length) {
			setBatchError("Informe a quantidade para gerar parcelas.");
			return;
		}
		if (
			installments.some(
				(item) => !item.methodId || !dateSchema.safeParse(item.date).success,
			)
		) {
			setBatchError("Informe o tipo e a data de todas as parcelas.");
			return;
		}
		setSaving(true);
		try {
			for (let index = savedItems; index < installments.length; index++) {
				const item = installments[index];
				await create.mutateAsync({
					paymentForeignId: payment.id,
					paymentMethodForeignId: item.methodId,
					paymentDate: item.date,
					installmentPrice: item.value,
					isPaid: "false",
				});
				setSavedItems(index + 1);
			}
			setBatchError("");
			await onSaved();
		} catch {
			setBatchError(
				"Não foi possível salvar todas as parcelas. Tente novamente.",
			);
		} finally {
			setSaving(false);
		}
	}

	async function saveEdit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;
		if (!editingId) return;
		const parsed = paymentItemUpdateSchema.safeParse({
			...editValues,
			paymentForeignId: payment.id,
		});
		if (!parsed.success) {
			setEditError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			await update.mutateAsync({
				input: parsed.data,
				identity: { id: editingId },
			});
			setEditingId(null);
			setEditError("");
			await onSaved();
		} catch {
			setEditError("Não foi possível salvar a parcela.");
		}
	}

	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				{remainingCents > 0 && (
					<form onSubmit={createInstallments} className="grid gap-md">
						<FieldSet disabled={busy}>
							<FieldLegend>Gerar parcelas</FieldLegend>
							<FieldGroup className="grid gap-md sm:grid-cols-2">
								<Field className="grid gap-1">
									<FieldLabel htmlFor="payment-item-count">
										Quantidade de parcelas
									</FieldLabel>
									<Input
										id="payment-item-count"
										type="number"
										min={1}
										max={120}
										required
										value={count}
										disabled={busy || savedItems > 0}
										onChange={(event) =>
											changeCount(Number(event.target.value))
										}
									/>
								</Field>
							</FieldGroup>
						</FieldSet>
						<PaymentInstallmentsTable
							items={installments}
							methods={methods}
							totalCents={remainingCents}
							disabled={busy || savedItems > 0}
							onDelete={(item) => {
								const rows = removeInstallment(
									installments,
									item.id,
									remainingCents,
								);
								setInstallments(rows);
								setCount(rows.length);
							}}
							onChange={setInstallments}
						/>
						{batchError && <FieldError>{batchError}</FieldError>}
						<Button type="submit" disabled={busy}>
							{saving ? "Salvando..." : "Gerar parcelas"}
						</Button>
					</form>
				)}
				{editingId && (
					<form onSubmit={saveEdit} className="grid gap-md sm:grid-cols-2">
						<FieldSet disabled={busy} className="sm:col-span-2">
							<FieldLegend>Alterar parcela</FieldLegend>
							<FieldGroup className="grid gap-md sm:grid-cols-2">
								<Field className="grid gap-1">
									<FieldLabel htmlFor="edit-payment-method">
										Tipo de pagamento
									</FieldLabel>
									<SelectCombobox
										id="edit-payment-method"
										required
										value={editValues.paymentMethodForeignId}
										onChange={(event) =>
											setEditValues((current) => ({
												...current,
												paymentMethodForeignId: event.target.value,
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
									<FieldLabel htmlFor="edit-payment-date">Data</FieldLabel>
									<Input
										id="edit-payment-date"
										type="date"
										required
										value={editValues.paymentDate}
										onChange={(event) =>
											setEditValues((current) => ({
												...current,
												paymentDate: event.target.value,
											}))
										}
									/>
								</Field>
								<Field className="grid gap-1">
									<FieldLabel htmlFor="edit-payment-value">Valor</FieldLabel>
									<Input
										id="edit-payment-value"
										type="number"
										min={0}
										step="0.01"
										required
										value={editValues.installmentPrice}
										onChange={(event) =>
											setEditValues((current) => ({
												...current,
												installmentPrice: Number(event.target.value),
											}))
										}
									/>
								</Field>
								<Field className="grid gap-1">
									<FieldLabel htmlFor="edit-payment-status">
										Situação
									</FieldLabel>
									<SelectCombobox
										id="edit-payment-status"
										value={editValues.isPaid}
										onChange={(event) =>
											setEditValues((current) => ({
												...current,
												isPaid: event.target.value,
											}))
										}
									>
										<option value="false">Pendente</option>
										<option value="true">Pago</option>
									</SelectCombobox>
								</Field>
								{editError && (
									<FieldError className="sm:col-span-2">{editError}</FieldError>
								)}
								<div className="flex gap-sm sm:col-span-2">
									<Button type="submit" disabled={busy}>
										Salvar parcela
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => setEditingId(null)}
									>
										Cancelar
									</Button>
								</div>
							</FieldGroup>
						</FieldSet>
					</form>
				)}
				{deleteError && <FieldError>{deleteError}</FieldError>}
				<PaymentItemsDataTable
					items={payment.paymentItems}
					methods={methods}
					disabled={busy}
					onDelete={(item) => void deleteItem(item.id)}
					onEdit={(item) => {
						setEditingId(item.id);
						setEditValues({
							paymentMethodForeignId: item.paymentMethodForeignId,
							paymentDate: item.paymentDate.slice(0, 10),
							installmentPrice: item.installmentPrice,
							isPaid: item.isPaid,
						});
					}}
				/>
			</CardContent>
		</Card>
	);
}
