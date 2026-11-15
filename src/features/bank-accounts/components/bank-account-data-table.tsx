import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type BankAccount = {
	id: string;
	bank: string;
};

const bankAccounts: BankAccount[] = [
	{ id: "conta-1", bank: "Banco do Brasil" },
	{ id: "conta-2", bank: "Caixa Econômica Federal" },
	{ id: "conta-3", bank: "Banco do Nordeste" },
	{ id: "conta-4", bank: "Itaú Unibanco" },
];

const columnHelper = createColumnHelper<DataTableFeatures, BankAccount>();

const columns = columnHelper.columns([
	columnHelper.accessor("bank", {
		header: "Banco",
	}),
]);

export function BankAccountDataTable() {
	return (
		<DataTable
			columns={columns}
			data={bankAccounts}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(bankAccount) => bankAccount.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar conta bancária</ContextMenuItem>
					<ContextMenuItem>Visualizar lançamentos</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
