import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Module } from "../module-type";
const helper = createColumnHelper<DataTableFeatures, Module>();
const columns = helper.columns([
	helper.accessor("applicationModule", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function ModuleDataTable({ items }: { items: Module[] }) {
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
							navigate({ to: "/modulos/$id", params: { id: item.id } })
						}
					>
						Alterar módulo
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
