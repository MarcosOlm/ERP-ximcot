import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Button } from "#/components/ui/button";
import { Field, FieldLabel } from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { sessionOptions } from "#/features/auth-module/auth-hook";
import { hasPermission } from "#/features/auth-module/auth-permissions";
import { paymentMethodsOptions } from "#/features/cashier-module/payment-method/payment-method-hook";
import type { PaymentMethod } from "#/features/cashier-module/payment-method/payment-method-type";
import { bankAccountsOptions } from "#/features/company-module/bank-account/bank-account-hook";
import type { BankAccount } from "#/features/company-module/bank-account/bank-account-type";
import { InvoicePaymentForm } from "#/features/invoice-module/invoice/components/invoice-payment-form";
import { createInvoiceByOrder } from "#/features/invoice-module/invoice/invoice-service";
import { OrderTabs } from "#/features/order-module/order/components/order-tabs";
import { orderOptions } from "#/features/order-module/order/order-hook";
import type { Order } from "#/features/order-module/order/order-type";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import type { Partner } from "#/features/partner-module/partner/partner-type";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/faturar-pedido/$id",
)({
	loader: async ({ context, params }) => {
		const session = await context.queryClient.ensureQueryData(sessionOptions());
		const canView = hasPermission(session, "CASHIER", "GET");
		if (!canView) return { canView, order: null, billingData: null };

		const order = await context.queryClient.fetchQuery(orderOptions(params.id));
		if (!hasPermission(session, "CASHIER", "POST") || order.invoiceForeignId)
			return { canView, order, billingData: null };

		const [partners, accounts, methods] = await Promise.all([
			context.queryClient.ensureQueryData(partnersOptions()),
			context.queryClient.ensureQueryData(bankAccountsOptions()),
			context.queryClient.ensureQueryData(paymentMethodsOptions()),
		]);
		return { canView, order, billingData: { partners, accounts, methods } };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { canView, order, billingData } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Faturar pedido</h1>
				</header>
				{!canView ? (
					<output>Você não tem permissão para acessar o caixa.</output>
				) : order ? (
					<section className="grid gap-lg">
						<section className="grid gap-xs">
							<h2 className="text-lg font-medium">
								Pedido #{order.orderNumber}
							</h2>
							<p>
								{order.client.name} · {order.seller.name}
							</p>
							<p>{order.orderItems.length} itens</p>
						</section>
						<OrderBilling
							key={order.id}
							order={order}
							billingData={billingData}
						/>
					</section>
				) : null}
			</div>
		</main>
	);
}

type BillingData = {
	partners: Partner[];
	accounts: BankAccount[];
	methods: PaymentMethod[];
};

function OrderBilling({
	order,
	billingData,
}: {
	order: Order;
	billingData: BillingData | null;
}) {
	const client = useQueryClient();
	const createInvoice = useMutation({ mutationFn: createInvoiceByOrder });
	const [freight, setFreight] = useState("");
	const [transporter, setTransporter] = useState("");
	const invoiceId = useRef<string | null>(null);
	const [locked, setLocked] = useState(false);
	const [done, setDone] = useState(false);
	const total =
		order.orderItems.reduce(
			(sum, item) =>
				sum +
				Math.round(item.quantity * (item.sellingPrice - item.discount) * 100),
			0,
		) / 100;
	const transporters =
		billingData?.partners.filter((partner) =>
			partner.partnerItems.some(
				(item) => item.isEnable && item.partnerType.name === "TRANSPORTER",
			),
		) ?? [];
	return (
		<section className="grid gap-lg">
			<OrderTabs
				initialOrder={order}
				data={{
					deposits: order.deposit ? [order.deposit] : [],
					sellers: [order.seller],
					clients: [order.client],
					operations: [order.operation],
					products: order.orderItems.map((item) => item.product),
				}}
				readOnly
			/>
			{!billingData || order.invoiceForeignId ? (
				<>
					{order.invoiceForeignId && (
						<output>Este pedido já foi faturado.</output>
					)}
					<Button type="button" disabled>
						Faturar
					</Button>
				</>
			) : (
				<>
					<fieldset
						disabled={locked || done}
						className="grid gap-md sm:grid-cols-2"
					>
						<legend className="mb-md text-lg font-medium">Frete</legend>
						<Field>
							<FieldLabel htmlFor="billing-freight">
								Tipo do frete (opcional)
							</FieldLabel>
							<Input
								id="billing-freight"
								placeholder="Ex.: CIF ou FOB"
								maxLength={30}
								value={freight}
								onChange={(e) => setFreight(e.target.value)}
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="billing-transporter">
								Transportadora (opcional)
							</FieldLabel>
							<SelectCombobox
								id="billing-transporter"
								value={transporter}
								onChange={(e) => setTransporter(e.target.value)}
							>
								<option value="">Nenhuma</option>
								{transporters.map((item) => (
									<option key={item.id} value={item.id}>
										{item.name}
									</option>
								))}
							</SelectCombobox>
						</Field>
					</fieldset>
					{done ? (
						<output>Pedido faturado e pagamento cadastrado com sucesso.</output>
					) : (
						<InvoicePaymentForm
							totalAmount={total}
							accounts={billingData.accounts}
							users={[]}
							methods={billingData.methods}
							disabled={!order.orderItems.length || total < 0}
							submitLabel="Faturar"
							confirmation={`Faturar o pedido #${order.orderNumber} e cadastrar o pagamento de ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}?`}
							prepareInvoice={async () => {
								if (invoiceId.current) return invoiceId.current;
								setLocked(true);
								try {
									const invoice = await createInvoice.mutateAsync({
										freight_type: freight.trim() || null,
										transporterForeignId: transporter || null,
										orderForeignId: order.id,
									});
									invoiceId.current = invoice.id;
									return invoice.id;
								} catch (error) {
									setLocked(false);
									throw error;
								}
							}}
							onSaved={async () => {
								setDone(true);
								await Promise.all([
									client.invalidateQueries({ queryKey: ["invoice-module"] }),
									client.invalidateQueries({ queryKey: ["order-module"] }),
									client.invalidateQueries({ queryKey: ["cashier-module"] }),
								]);
							}}
						/>
					)}
				</>
			)}
		</section>
	);
}
