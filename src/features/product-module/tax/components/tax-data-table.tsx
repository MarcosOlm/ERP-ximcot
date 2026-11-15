import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Tax } from "../tax-type";
const helper = createColumnHelper<DataTableFeatures, Tax>();
const columns = helper.columns([
	helper.accessor("aliquotaIcms", {
		header: "ICMS (%)",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("aliquotaIpi", {
		header: "IPI (%)",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("productOrigin", {
		header: "Origem",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("taxConfiguration", {
		header: "Configuração",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function TaxDataTable({ items }: { items: Tax[] }) {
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
							navigate({ to: "/tributacoes/$id", params: { id: item.id } })
						}
					>
						Alterar tributação
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
