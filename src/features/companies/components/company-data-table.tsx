import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Company = {
	id: string;
	name: string;
	root: string;
};

const companies: Company[] = [
	{ id: "empresa-1", name: "Ximcot Comércio", root: "12.345.678/0001-90" },
	{ id: "empresa-2", name: "MusicPro João Pessoa", root: "23.456.789/0001-01" },
	{ id: "empresa-3", name: "Som & Luz Recife", root: "34.567.890/0001-12" },
	{ id: "empresa-4", name: "Áudio Brasil", root: "45.678.901/0001-23" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Company>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
	columnHelper.accessor("root", {
		header: "CNPJ",
	}),
]);

export function CompanyDataTable() {
	return (
		<DataTable
			columns={columns}
			data={companies}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(company) => company.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar empresa</ContextMenuItem>
					<ContextMenuItem>Visualizar filiais</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
