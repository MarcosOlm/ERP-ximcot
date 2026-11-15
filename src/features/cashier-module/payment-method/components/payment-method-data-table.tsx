import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { PaymentMethod } from "../payment-method-type";
const helper = createColumnHelper<DataTableFeatures, PaymentMethod>();
const columns = helper.columns([
	helper.accessor("method", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function PaymentMethodDataTable({ items }: { items: PaymentMethod[] }) {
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
							navigate({ to: "/formas-pagamento/$id", params: { id: item.id } })
						}
					>
						Alterar forma de pagamento
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
