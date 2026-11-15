import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Product } from "../product-type";
const helper = createColumnHelper<DataTableFeatures, Product>();
const columns = helper.columns([
	helper.accessor("code", { header: "Código" }),
	helper.accessor("description", { header: "Descrição" }),
	helper.accessor((row) => row.manufactor?.name ?? "—", {
		id: "manufactor",
		header: "Fabricante",
	}),
	helper.accessor((row) => row.productType?.type ?? "—", {
		id: "type",
		header: "Tipo",
	}),
	helper.accessor("isEnable", {
		header: "Ativo",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);
export function ProductDataTable({ items }: { items: Product[] }) {
	const navigate = useNavigate();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					<ContextMenuItem
						onClick={() =>
							navigate({ to: "/produtos/$id", params: { id: item.id } })
						}
					>
						Alterar produto
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
