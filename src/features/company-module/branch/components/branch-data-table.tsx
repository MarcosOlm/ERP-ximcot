import { useNavigate } from "@tanstack/react-router";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Branch } from "../branch-type";

const helper = createColumnHelper<DataTableFeatures, Branch>();
const columns = helper.columns([
	helper.accessor("name", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("document", {
		header: "CNPJ",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("branchOrder", {
		header: "Ordem",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function BranchDataTable({ items }: { items: Branch[] }) {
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
							navigate({ to: "/filiais/$id", params: { id: item.id } })
						}
					>
						Alterar filial
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
