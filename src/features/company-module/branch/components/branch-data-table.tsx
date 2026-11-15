import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Branch = {
	id: string;
	name: string;
	branch: string;
};

const branch: Branch[] = [
	{ id: "empresa-1", name: "Ximcot Comércio", branch: "12.345.678/0001-90" },
	{
		id: "empresa-2",
		name: "MusicPro João Pessoa",
		branch: "23.456.789/0001-01",
	},
	{ id: "empresa-3", name: "Som & Luz Recife", branch: "34.567.890/0001-12" },
	{ id: "empresa-4", name: "Áudio Brasil", branch: "45.678.901/0001-23" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Branch>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
	columnHelper.accessor("branch", {
		header: "CNPJ",
	}),
]);

export function BranchDataTable() {
	return (
		<DataTable
			columns={columns}
			data={branch}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(branchItem) => branchItem.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar filial</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
