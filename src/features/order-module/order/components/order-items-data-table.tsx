import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
export type CreateOrderItem = {
	id?: string;
	orderForeignId: string;
	sellingPrice: number;
	discount: number;
	quantity: number;
	product: { id: string; code: string; description: string };
};
type Item = CreateOrderItem;
const helper = createColumnHelper<DataTableFeatures, Item>();
const columns = helper.columns([
	helper.accessor((row) => row.product.code, { id: "code", header: "Código" }),
	helper.accessor((row) => row.product.description, {
		id: "description",
		header: "Descrição",
	}),
	helper.accessor("quantity", { header: "Quantidade" }),
	helper.accessor("sellingPrice", { header: "Preço" }),
	helper.accessor("discount", { header: "Desconto" }),
]);
export function CreateOrderDataTable({
	items,
	onEdit,
}: {
	items: Item[];
	onEdit?: (item: Item) => void;
}) {
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) =>
				item.id ?? `${item.orderForeignId}-${item.product.id}`
			}
			renderContextMenu={(item) =>
				onEdit ? (
					<ContextMenuGroup>
						<ContextMenuItem onClick={() => onEdit(item)}>
							Alterar item
						</ContextMenuItem>
					</ContextMenuGroup>
				) : null
			}
		/>
	);
}
