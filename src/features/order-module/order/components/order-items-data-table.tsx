import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { useReadOnly } from "#/components/read-only-scope";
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
	onDelete,
	disabled = false,
}: {
	items: Item[];
	onEdit?: (item: Item) => void;
	onDelete?: (item: Item) => void;
	disabled?: boolean;
}) {
	const readOnly = useReadOnly();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) =>
				item.id ?? `${item.orderForeignId}-${item.product.id}`
			}
			renderContextMenu={(item) =>
				!readOnly && (onEdit || onDelete) ? (
					<ContextMenuGroup>
						{onEdit && (
							<ContextMenuItem disabled={disabled} onClick={() => onEdit(item)}>
								Alterar item
							</ContextMenuItem>
						)}
						{onDelete && (
							<ContextMenuItem
								variant="destructive"
								disabled={disabled || !item.id}
								onClick={() => onDelete(item)}
							>
								Excluir item
							</ContextMenuItem>
						)}
					</ContextMenuGroup>
				) : null
			}
		/>
	);
}
