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
import { SelectCombobox } from "#/components/ui/select-combobox";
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
	branches: { id: string; name: string }[];
	onSaved: (invoice: Invoice) => void | Promise<void>;
	draft?: Partial<InvoiceCreateForm>;
	registerSubmit: (submit: (() => Promise<void>) | null) => void;
	onFailed: () => void;
};
const initial: InvoiceCreateForm = {
	invoiceNumber: 0,
	freight_type: "",
	operationForeignId: "",
	partnerForeignId: "",
	transporterForeignId: "",
	branchForeignId: "",
	orderForeignId: null,
	paymentForeignId: null,
};

export function InvoiceForm({
	invoice,
	operations,
	partners,
	orders,
	branches,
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
	const [values, setValues] = useState<InvoiceCreateForm>(() =>
		invoice
			? {
					invoiceNumber: invoice.invoiceNumber,
					freight_type: invoice.freight_type,
					operationForeignId: invoice.operationForeignId,
					partnerForeignId: invoice.partnerForeignId,
					transporterForeignId: invoice.transporterForeignId,
					orderForeignId: invoice.orderForeignId,
					paymentForeignId: invoice.paymentForeignId,
					branchForeignId: invoice.branchForeignId ?? "",
				}
			: { ...initial, ...draft },
	);
	const selectedOperation = operations.find(
		(item) => item.id === values.operationForeignId,
	);
	const isInput = selectedOperation?.isInput;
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
	const change = (
		key: keyof InvoiceCreateForm,
		value: string | number | null,
	) => setValues((current) => ({ ...current, [key]: value }));
	async function submit(event: FormEvent) {
		event.preventDefault();
		const parsed = invoiceCreateSchema.safeParse(values);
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
			await onSaved({ ...saved, branchForeignId: parsed.data.branchForeignId });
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
								<Input
									id="invoice-number"
									type="number"
									min="0"
									required
									value={values.invoiceNumber}
									onChange={(e) =>
										change("invoiceNumber", Number(e.target.value))
									}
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
									{isInput === false
										? "Destinatário (cliente)"
										: "Emitente (fornecedor)"}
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
								<FieldLabel htmlFor="invoice-freight">Tipo do frete</FieldLabel>
								<Input
									id="invoice-freight"
									required
									value={values.freight_type}
									onChange={(e) => change("freight_type", e.target.value)}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-3">Transportadora</FieldLabel>
								<SelectCombobox
									id="invoice-form-3"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.transporterForeignId}
									onChange={(e) =>
										change("transporterForeignId", e.target.value)
									}
								>
									<option value="">Selecione</option>
									{transporters.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="invoice-form-4">
									{isInput === false
										? "Emitente (filial)"
										: "Destinatário (filial)"}
								</FieldLabel>
								<SelectCombobox
									id="invoice-form-4"
									className="border-input bg-background h-9 rounded border px-3"
									required
									value={values.branchForeignId}
									onChange={(e) => change("branchForeignId", e.target.value)}
								>
									<option value="">Selecione</option>
									{branches.map((item) => (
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
