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
import { NumericInput } from "#/components/ui/numeric-input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { parseNumericInput } from "#/lib/field-validation";
import { useCreateInvoice, useUpdateInvoice } from "../invoice-hook";
import { invoiceCreateSchema } from "../invoice-schema";
import type { Invoice, InvoiceCreateForm } from "../invoice-type";

type Choice = { id: string; name: string };
type Props = {
	invoice?: Invoice;
	operations: (Choice & { isInput: boolean })[];
	partners: (Choice & {
		partnerItems: { isEnable: boolean; partnerType: { name: string } }[];
	})[];
	orders: { id: string; orderNumber: number }[];
	onSaved: (invoice: Invoice) => void | Promise<void>;
	draft?: Partial<InvoiceCreateForm>;
	registerSubmit: (submit: (() => Promise<void>) | null) => void;
	onFailed: () => void;
};
type FormValues = Omit<InvoiceCreateForm, "invoiceNumber"> & {
	invoiceNumber: string;
};
const initial: FormValues = {
	invoiceNumber: "",
	freight_type: null,
	operationForeignId: "",
	partnerForeignId: "",
	transporterForeignId: null,
	orderForeignId: null,
	paymentForeignId: null,
};

export function InvoiceForm({
	invoice,
	operations,
	partners,
	orders,
	onSaved,
	registerSubmit,
	onFailed,
	draft,
}: Props) {
	const formRef = useRef<HTMLFormElement>(null);
	useEffect(() => {
		registerSubmit(async () => {
			if (!formRef.current?.reportValidity())
				throw new Error("Campos obrigatórios");
			formRef.current.requestSubmit();
		});
		return () => registerSubmit(null);
	}, [registerSubmit]);
	const [values, setValues] = useState<FormValues>(() =>
		invoice
			? {
					invoiceNumber: String(invoice.invoiceNumber),
					freight_type: invoice.freight_type,
					operationForeignId: invoice.operationForeignId,
					partnerForeignId: invoice.partnerForeignId,
					transporterForeignId: invoice.transporterForeignId,
					orderForeignId: invoice.orderForeignId,
					paymentForeignId: invoice.paymentForeignId,
				}
			: {
					...initial,
					...draft,
					invoiceNumber: String(draft?.invoiceNumber ?? ""),
				},
	);
	const selectedOperation = operations.find(
		(item) => item.id === values.operationForeignId,
	);
	const eligiblePartners = partners.filter((item) =>
		item.partnerItems.some(
			(entry) =>
				entry.isEnable &&
				entry.partnerType.name ===
					(selectedOperation?.isInput === false ? "CLIENT" : "MANUFACTOR"),
		),
	);
	const transporters = partners.filter((item) =>
		item.partnerItems.some(
			(entry) => entry.isEnable && entry.partnerType.name === "TRANSPORTER",
		),
	);
	const [error, setError] = useState("");
	const create = useCreateInvoice();
	const update = useUpdateInvoice();
	const pending = create.isPending || update.isPending;
	const change = (key: keyof FormValues, value: string | null) =>
		setValues((current) => ({ ...current, [key]: value }));
	async function submit(event: FormEvent) {
		event.preventDefault();
		const parsed = invoiceCreateSchema.safeParse({
			...values,
			invoiceNumber: parseNumericInput(values.invoiceNumber),
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			onFailed();
			return;
		}
		setError("");
		try {
			const saved = invoice
				? await update.mutateAsync({
						input: parsed.data,
						identity: { id: invoice.id },
					})
				: await create.mutateAsync(parsed.data);
			await onSaved(saved);
		} catch {
			setError("Não foi possível salvar o lançamento.");
			onFailed();
		}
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
						<FieldLegend>Dados gerais</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-number">
									Número do documento
								</FieldLabel>
								<NumericInput
									id="invoice-number"
									placeholder="Ex.: 12345"
									required
									value={values.invoiceNumber}
									onChange={(e) => change("invoiceNumber", e.target.value)}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-1">Operação</FieldLabel>
								<SelectCombobox
									id="invoice-form-1"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.operationForeignId}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											operationForeignId: e.target.value,
											partnerForeignId: "",
											orderForeignId: null,
										}))
									}
								>
									<option value="">Selecione</option>
									{operations.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-2">
									Cliente/Fornecedor
								</FieldLabel>
								<SelectCombobox
									id="invoice-form-2"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.partnerForeignId}
									onChange={(e) => change("partnerForeignId", e.target.value)}
								>
									<option value="">Selecione</option>
									{eligiblePartners.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-freight">
									Tipo do frete (opcional)
								</FieldLabel>
								<Input
									id="invoice-freight"
									placeholder="Ex.: CIF ou FOB"
									value={values.freight_type ?? ""}
									onChange={(e) =>
										change("freight_type", e.target.value || null)
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-3">
									Transportadora (opcional)
								</FieldLabel>
								<SelectCombobox
									id="invoice-form-3"
									className="border-input bg-background h-9 rounded border px-3"
									value={values.transporterForeignId ?? ""}
									onChange={(e) =>
										change("transporterForeignId", e.target.value || null)
									}
								>
									<option value="">Nenhuma</option>
									{transporters.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-5">
									Pedido{" "}
									{selectedOperation?.isInput === false ? "" : "(opcional)"}
								</FieldLabel>
								<SelectCombobox
									id="invoice-form-5"
									className="border-input bg-background h-9 rounded border px-3"
									required={selectedOperation?.isInput === false}
									value={values.orderForeignId ?? ""}
									onChange={(e) =>
										change("orderForeignId", e.target.value || null)
									}
								>
									<option value="">Nenhum</option>
									{orders.map((item) => (
										<option key={item.id} value={item.id}>
											{item.orderNumber}
										</option>
									))}
								</SelectCombobox>
							</Field>
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button type="submit" disabled={pending}>
									{pending
										? "Salvando..."
										: invoice
											? "Salvar alterações"
											: "Cadastrar lançamento"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
