import { useHotkeys } from "@tanstack/react-hotkeys";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { useReadOnly } from "#/components/read-only-scope";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { getPayment } from "#/features/cashier-module/payment/payment-service";
import type { Payment } from "#/features/cashier-module/payment/payment-type";
import {
	getOrder,
	updateOrder,
} from "#/features/order-module/order/order-service";
import { getInvoice, updateInvoice } from "../invoice-service";
import type { Invoice, InvoiceCreateForm } from "../invoice-type";
import { InvoiceForm } from "./invoice-form";
import { InvoiceItemForm } from "./invoice-item-form";
import { InvoicePaymentForm } from "./invoice-payment-form";

type Data = {
	operations: { id: string; name: string; isInput: boolean }[];
	partners: {
		id: string;
		name: string;
		partnerItems: { isEnable: boolean; partnerType: { name: string } }[];
	}[];
	orders: { id: string; orderNumber: number }[];
	products: { id: string; code: string; description: string }[];
	deposits: { id: string; name: string }[];
	accounts: { id: string; bank: string }[];
	users: { id: string; username: string }[];
	methods: { id: string; method: string }[];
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
	const readOnly = useReadOnly();
	const [payment, setPayment] = useState<Payment | undefined>();
	const [active, setActive] = useState("invoice");
	const [waiting, setWaiting] = useState<string | null>(null);
	const pendingTab = useRef<string | null>(null);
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
		setInvoice(updated);
		if (updated.payment?.id) setPayment(await getPayment(updated.payment.id));
		await queryClient.invalidateQueries({
			queryKey: ["invoice-module", "invoice"],
		});
	}
	async function changeTab(next: string) {
		if (next === "invoice") {
			pendingTab.current = null;
			setWaiting(null);
			setActive(next);
			return;
		}
		if (invoice) {
			if (next === "debit-payment" && !readOnly && invoice.payment?.id) {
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
		if (!submitInvoice || pendingTab.current) return;
		pendingTab.current = next;
		setWaiting(next);
		try {
			await submitInvoice();
		} catch {
			pendingTab.current = null;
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
			</TabsList>
			<TabsContent value="invoice">
				<InvoiceForm
					invoice={invoice}
					operations={data.operations}
					partners={data.partners}
					orders={data.orders}
					draft={draft}
					onSaved={async (saved) => {
						setInvoice(saved);
						if (pendingTab.current) {
							setActive(pendingTab.current);
							pendingTab.current = null;
							setWaiting(null);
						}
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
										depositForeignId: order.depositForeignId,
									},
									{ id: order.id },
								);
							await queryClient.invalidateQueries({
								queryKey: ["order-module"],
							});
						}
					}}
					registerSubmit={registerSubmit}
					onFailed={() => {
						pendingTab.current = null;
						setWaiting(null);
					}}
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
				{invoice && readOnly && (
					<section className="rounded border border-border bg-card p-lg">
						<h2 className="text-lg font-medium">Pagamento</h2>
						{invoice.payment ? (
							<>
								<p>
									Valor total:{" "}
									{invoice.payment.totalValue.toLocaleString("pt-BR", {
										style: "currency",
										currency: "BRL",
									})}
								</p>
								<ul className="mt-md grid gap-sm">
									{invoice.payment.paymentItems.map((item) => (
										<li
											key={item.id}
											className="rounded border border-border p-sm"
										>
											{item.paymentDate} ·{" "}
											{item.installmentPrice.toLocaleString("pt-BR", {
												style: "currency",
												currency: "BRL",
											})}{" "}
											· {item.isPaid === "true" ? "Pago" : "Pendente"}
										</li>
									))}
								</ul>
							</>
						) : (
							<p className="text-muted-foreground">
								Nenhum pagamento vinculado.
							</p>
						)}
					</section>
				)}
				{invoice && !readOnly && (
					<InvoicePaymentForm
						invoice={invoice}
						payment={payment}
						accounts={data.accounts}
						users={data.users}
						methods={data.methods}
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
		</Tabs>
	);
}
