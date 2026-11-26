import { useQuery } from "@tanstack/react-query";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ReadOnlyScope } from "#/components/read-only-scope";
import { Button } from "#/components/ui/button";
import { type ProductMovement, productHistory } from "../product-history";
import { productHistoryOptions } from "../product-history-hook";

const quantity = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 6 });
const money = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
});
const helper = createColumnHelper<DataTableFeatures, ProductMovement>();
const columns = helper.columns([
	helper.accessor("invoiceNumber", { header: "Nota" }),
	helper.accessor((row) => row.operation.name, {
		id: "operation",
		header: "Operação",
	}),
	helper.accessor((row) => row.operation.isInput, {
		id: "direction",
		header: "Movimento",
		cell: (info) => (info.getValue() ? "Entrada" : "Saída"),
	}),
	helper.accessor(
		(row) => (row.operation.isInput ? row.emitter.name : row.addressee.name),
		{ id: "partner", header: "Parceiro" },
	),
	helper.accessor((row) => row.invoiceItems.deposit.name, {
		id: "deposit",
		header: "Depósito",
	}),
	helper.accessor(
		(row) => row.invoiceItems.quantity * (row.operation.isInput ? 1 : -1),
		{
			id: "quantity",
			header: "Quantidade (+/−)",
			cell: (info) => quantity.format(info.getValue()),
		},
	),
	helper.accessor((row) => row.invoiceItems.unitPrice, {
		id: "unitPrice",
		header: "Valor unitário",
		cell: (info) => money.format(info.getValue()),
	}),
]);

export function ProductHistoryTab({ productId }: { productId: string }) {
	const history = useQuery(productHistoryOptions(productId));
	if (history.isPending) return <output>Carregando histórico...</output>;
	if (history.isError)
		return (
			<ReadOnlyScope readOnly={false}>
				<section className="grid gap-sm">
					<p role="alert">Não foi possível carregar o histórico do produto.</p>
					<Button
						type="button"
						variant="outline"
						disabled={history.isFetching}
						onClick={() => void history.refetch()}
					>
						Tentar novamente
					</Button>
				</section>
			</ReadOnlyScope>
		);
	const { items, inputs, outputs, balance } = productHistory(
		history.data,
		productId,
	);
	return (
		<section aria-label="Histórico do produto" className="grid gap-md">
			<dl className="flex flex-wrap gap-xl rounded border p-md">
				{[
					["Entradas", inputs],
					["Saídas", outputs],
					["Saldo", balance],
				].map(([label, value]) => (
					<div key={label}>
						<dt className="text-muted-foreground">{label}</dt>
						<dd className="text-lg font-medium tabular-nums">
							{quantity.format(Number(value))}
						</dd>
					</div>
				))}
			</dl>
			<DataTable
				columns={columns}
				data={items}
				getRowId={(item) => item.invoiceItems.id}
				renderContextMenu={() => null}
				emptyMessage="Nenhuma movimentação para este produto."
			/>
		</section>
	);
}
