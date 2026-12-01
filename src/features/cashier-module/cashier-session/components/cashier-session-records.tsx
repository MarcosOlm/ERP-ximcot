import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import type { CashierSessionDetail } from "../cashier-session-type";
import { formatInstant } from "#/lib/format-instant";

const currency = (value: number) =>
	value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const transaction = createColumnHelper<
	DataTableFeatures,
	CashierSessionDetail["cashierTransactions"][number]
>();
const transactionColumns = transaction.columns([
	transaction.accessor("instant", {
		header: "Data",
		cell: (info) => formatInstant(info.getValue()),
	}),
	transaction.accessor((row) => row.transactionType.name, {
		id: "type",
		header: "Tipo",
	}),
	transaction.accessor("value", {
		header: "Valor",
		cell: (info) => currency(info.getValue()),
	}),
]);
const payment = createColumnHelper<
	DataTableFeatures,
	CashierSessionDetail["payments"][number]
>();
const paymentColumns = payment.columns([
	payment.accessor("id", { header: "Pagamento" }),
	payment.accessor("invoiceForeignId", { header: "Lançamento" }),
	payment.accessor("totalValue", {
		header: "Valor",
		cell: (info) => currency(info.getValue()),
	}),
]);

export function CashierSessionRecords({
	session,
}: {
	session: CashierSessionDetail;
}) {
	return (
		<>
			<section
				aria-labelledby="session-transactions-title"
				className="grid gap-md"
			>
				<h2 id="session-transactions-title" className="text-lg font-medium">
					Movimentações
				</h2>
				<DataTable
					columns={transactionColumns}
					data={session.cashierTransactions}
					getRowId={(item) => item.id}
					renderContextMenu={() => null}
					emptyMessage="Nenhuma movimentação nesta sessão."
				/>
			</section>
			<section aria-labelledby="session-payments-title" className="grid gap-md">
				<h2 id="session-payments-title" className="text-lg font-medium">
					Pagamentos
				</h2>
				<DataTable
					columns={paymentColumns}
					data={session.payments}
					getRowId={(item) => item.id}
					renderContextMenu={() => null}
					emptyMessage="Nenhum pagamento nesta sessão."
				/>
			</section>
		</>
	);
}
