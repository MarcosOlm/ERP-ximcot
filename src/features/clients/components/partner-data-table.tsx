import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Partner = {
	name: string;
	document: string;
	city: string;
	type: string[];
};

const partner: Partner[] = [
	{
		name: "Bagre Guimarães",
		document: "778.889.991-00",
		city: "Belo horizonte",
		type: ["cliente"],
	},
	{
		name: "Neymar JR",
		document: "123.654.789-10",
		city: "Santos",
		type: ["cliente", "fornecedor"],
	},
	{
		name: "Vini gentileza",
		document: "007.887.998-07",
		city: "Rio de Janeiro",
		type: ["vendedor"],
	},
	{
		name: "Mini Leo Pessi",
		document: "999.999.999-99",
		city: "Bueno Ares",
		type: ["cliente", "transportador"],
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, Partner>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
	columnHelper.accessor("document", {
		header: "CFP/CNPJ",
	}),
	columnHelper.accessor("city", {
		header: "Cidade",
	}),
	columnHelper.accessor("type", {
		header: "Tipo",
	}),
]);

export function PartnersDataTable() {
	return (
		<DataTable
			columns={columns}
			data={partner}
			emptyMessage="No results."
			getRowId={(partnerItem) => partnerItem.document}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar cliente</ContextMenuItem>
					<ContextMenuItem>Visulisar pedidos do cliente</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
