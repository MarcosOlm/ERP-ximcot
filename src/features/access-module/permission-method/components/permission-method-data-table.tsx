import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { PermissionMethod } from "../permission-method-type";
const helper = createColumnHelper<DataTableFeatures, PermissionMethod>();
const columns = helper.columns([
	helper.accessor("method", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function PermissionMethodDataTable({
	items,
}: {
	items: PermissionMethod[];
}) {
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
							navigate({
								to: "/metodos-permissao/$id",
								params: { id: item.id },
							})
						}
					>
						Alterar método de permissão
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
