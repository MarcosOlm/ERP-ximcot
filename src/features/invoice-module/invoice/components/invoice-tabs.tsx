import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useHotkeys } from "@tanstack/react-hotkeys";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { listInvoicePartners } from "../../invoice-partners/invoice-partners-service";
import type { InvoicePartners } from "../../invoice-partners/invoice-partners-type";
import { InvoicePartnersForm } from "../../invoice-partners/components/invoice-partners-form";
import { getInvoice, updateInvoice } from "../invoice-service";
import {
	getOrder,
	updateOrder,
} from "#/features/order-module/order/order-service";
import type { Invoice, InvoiceCreateForm } from "../invoice-type";
import { InvoiceForm } from "./invoice-form";
import { InvoiceItemForm } from "./invoice-item-form";
import { InvoicePaymentForm } from "./invoice-payment-form";
import type { Payment } from "#/features/cashier-module/payment/payment-type";
import { getPayment } from "#/features/cashier-module/payment/payment-service";

type Data = {
	branches: { id: string; name: string }[];
	operations: { id: string; name: string; isInput: boolean }[];
	partners: {
		id: string;
		name: string;
		partnerItems: { partnerType: { name: string } }[];
	}[];
	orders: { id: string; orderNumber: number }[];
	products: { id: string; code: string; description: string }[];
	deposits: { id: string; name: string }[];
	accounts: { id: string; bank: string }[];
	users: { id: string; username: string }[];
	methods: { id: string; method: string }[];
	invoicePartners: InvoicePartners[];
};
export function InvoiceTabs({
	initialInvoice,
	data,
	draft,
}: {
	initialInvoice?: Invoice;
	data: Data;
	draft?: Partial<InvoiceCreateForm>;
}) {
	const [invoice, setInvoice] = useState(initialInvoice);
	const [payment, setPayment] = useState<Payment | undefined>();
	const [invoicePartners, setInvoicePartners] = useState(data.invoicePartners);
	const [active, setActive] = useState("invoice");
	const [waiting, setWaiting] = useState<string | null>(null);
	const [submitInvoice, setSubmitInvoice] = useState<
		(() => Promise<void>) | null
	>(null);
	const queryClient = useQueryClient();
	const registerSubmit = useCallback(
		(submit: (() => Promise<void>) | null) =>
			setSubmitInvoice(submit ? () => submit : null),
		[],
	);
	async function refresh() {
		if (!invoice) return;
		const updated = await getInvoice(invoice.id);
		setInvoice({ ...updated, branchForeignId: invoice.branchForeignId });
		if (updated.payment?.id) setPayment(await getPayment(updated.payment.id));
		await queryClient.invalidateQueries({
			queryKey: ["invoice-module", "invoice"],
		});
	}
	async function changeTab(next: string) {
		if (next === "invoice") {
			setWaiting(null);
			setActive(next);
			return;
		}
		if (invoice) {
			if (next === "debit-payment" && invoice.payment?.id && !payment) {
				setWaiting(next);
				try {
					setPayment(await getPayment(invoice.payment.id));
				} finally {
					setWaiting(null);
				}
			}
			setActive(next);
			return;
		}
		if (!submitInvoice || waiting) return;
		setWaiting(next);
		try {
			await submitInvoice();
		} catch {
			setWaiting(null);
		}
	}
	useHotkeys(
		[
			{ hotkey: "Alt+1", callback: () => void changeTab("invoice") },
			{ hotkey: "Alt+2", callback: () => void changeTab("invoice-items") },
			{ hotkey: "Alt+3", callback: () => void changeTab("debit-payment") },
		],
		{ ignoreInputs: false },
	);
	return (
		<Tabs value={active} onValueChange={(value) => void changeTab(value)}>
			<TabsList variant="line" className="w-full justify-start">
				<TabsTrigger value="invoice">Dados gerais</TabsTrigger>
				<TabsTrigger
					value="invoice-items"
					className={
						waiting === "invoice-items"
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Itens do lançamento
				</TabsTrigger>
				<TabsTrigger
					value="debit-payment"
					className={
						waiting === "debit-payment"
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Financeiro
				</TabsTrigger>
				<TabsTrigger
					value="partners"
					className={
						waiting === "partners"
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Parceiros
				</TabsTrigger>
			</TabsList>
			<TabsContent value="invoice">
				<InvoiceForm
					invoice={invoice}
					operations={data.operations}
					partners={data.partners}
					orders={data.orders}
					branches={data.branches}
					draft={draft}
					onSaved={async (saved) => {
						if (
							saved.orderForeignId &&
							data.operations.find(
								(item) => item.id === saved.operationForeignId,
							)?.isInput === false
						) {
							const order = await getOrder(saved.orderForeignId);
							if (order.invoiceForeignId !== saved.id)
								await updateOrder(
									{
										invoiceForeignId: saved.id,
										sellerForeignId: order.seller.id,
										clientForeignId: order.client.id,
										operationForeignId: order.operation.id,
										branchForeignId: saved.branchForeignId,
									},
									{ id: order.id },
								);
							await queryClient.invalidateQueries({
								queryKey: ["order-module"],
							});
						}
						setInvoice(saved);
						if (waiting) {
							setActive(waiting);
							setWaiting(null);
						}
					}}
					registerSubmit={registerSubmit}
					onFailed={() => setWaiting(null)}
				/>
			</TabsContent>
			<TabsContent value="invoice-items">
				{invoice && (
					<InvoiceItemForm
						invoice={invoice}
						products={data.products}
						deposits={data.deposits}
						onSaved={refresh}
					/>
				)}
			</TabsContent>
			<TabsContent value="debit-payment">
				{invoice && (
					<InvoicePaymentForm
						invoice={invoice}
						payment={payment}
						accounts={data.accounts}
						users={data.users}
						methods={data.methods}
						branches={data.branches}
						onSaved={async (saved) => {
							setPayment(saved);
							if (
								data.operations.find(
									(item) => item.id === invoice.operationForeignId,
								)?.isInput === false &&
								invoice.paymentForeignId !== saved.id
							) {
								await updateInvoice(
									{
										invoiceNumber: invoice.invoiceNumber,
										freight_type: invoice.freight_type,
										operationForeignId: invoice.operationForeignId,
										partnerForeignId: invoice.partnerForeignId,
										transporterForeignId: invoice.transporterForeignId,
										branchForeignId: invoice.branchForeignId,
										orderForeignId: invoice.orderForeignId,
										paymentForeignId: saved.id,
									},
									{ id: invoice.id },
								);
							}
							await refresh();
						}}
					/>
				)}
			</TabsContent>
			<TabsContent value="partners">
				{invoice && (
					<InvoicePartnersForm
						invoiceId={invoice.id}
						partners={data.partners}
						links={invoicePartners}
						onSaved={async () =>
							setInvoicePartners(await listInvoicePartners())
						}
					/>
				)}
			</TabsContent>
		</Tabs>
	);
}
