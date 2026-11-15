import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Seller = {
	id: string;
	name: string;
	document: string;
	email: string | null;
	telephone: string | null;
	isEnable: boolean;
};

const sellers: Seller[] = [
	{
		id: "vendedor-1",
		name: "João Silva",
		document: "505.114.888-65",
		email: "joao@ximcot.com.br",
		telephone: "(83) 98765-4321",
		isEnable: true,
	},
	{
		id: "vendedor-2",
		name: "Maria Oliveira",
		document: "714.225.990-04",
		email: "maria@ximcot.com.br",
		telephone: "(83) 99876-5432",
		isEnable: true,
	},
	{
		id: "vendedor-3",
		name: "Carlos Souza",
		document: "092.336.771-20",
		email: null,
		telephone: null,
		isEnable: false,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, Seller>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", { header: "Nome" }),
	columnHelper.accessor("document", { header: "Documento" }),
	columnHelper.accessor("email", {
		header: "E-mail",
		cell: (info) => info.getValue() ?? "—",
	}),
	columnHelper.accessor("telephone", {
		header: "Telefone",
		cell: (info) => info.getValue() ?? "—",
	}),
	columnHelper.accessor("isEnable", {
		header: "Ativo",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);

export function SellerDataTable() {
	return (
		<DataTable
			columns={columns}
			data={sellers}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(seller) => seller.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar vendedor</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
