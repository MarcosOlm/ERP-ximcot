import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { PartnerType } from "../partner-type-type";
const helper = createColumnHelper<DataTableFeatures, PartnerType>();
const columns = helper.columns([
	helper.accessor("name", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function PartnerTypeDataTable({ items }: { items: PartnerType[] }) {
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
							navigate({ to: "/tipos-parceiro/$id", params: { id: item.id } })
						}
					>
						Alterar tipo de parceiro
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
