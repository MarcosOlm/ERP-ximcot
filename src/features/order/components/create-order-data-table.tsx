import { useHotkeys } from "@tanstack/react-hotkeys";
import {
	type Cell,
	cellSelectionFeature,
	columnVisibilityFeature,
	createColumnHelper,
	type Row,
	rowSelectionFeature,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { useRef, useState } from "react";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuGroup,
	ContextMenuItem,
	ContextMenuTrigger,
} from "#/components/ui/context-menu";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "#/components/ui/table";

const features = tableFeatures({
	cellSelectionFeature,
	rowSelectionFeature,
	columnVisibilityFeature,
});

type DataTableFeatures = typeof features;

export type CreateOrderItem = {
	id: string;
	code: string;
	description: string;
	salePrice: number;
	quantity: number;
	total: number;
};

const orderItems: CreateOrderItem[] = [
	{
		id: "order-item-1",
		code: "PROD-001",
		description: "Capacete fechado preto fosco",
		salePrice: 349.9,
		quantity: 2,
		total: 699.8,
	},
	{
		id: "order-item-2",
		code: "PROD-002",
		description: "Óleo lubrificante 10W-40 1L",
		salePrice: 89.9,
		quantity: 4,
		total: 359.6,
	},
	{
		id: "order-item-3",
		code: "PROD-003",
		description: "Pneu traseiro 140/70-17",
		salePrice: 479,
		quantity: 1,
		total: 479,
	},
	{
		id: "order-item-4",
		code: "PROD-004",
		description: "Kit de transmissão completo",
		salePrice: 245,
		quantity: 2,
		total: 490,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, CreateOrderItem>();

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
});

const columns = columnHelper.columns([
	columnHelper.accessor("code", {
		header: "Código",
	}),
	columnHelper.accessor("description", {
		header: "Descrição",
	}),
	columnHelper.accessor("salePrice", {
		header: "Preço de venda",
		cell: (info) => currencyFormatter.format(info.getValue()),
	}),
	columnHelper.accessor("quantity", {
		header: "Quantidade",
	}),
	columnHelper.accessor("total", {
		header: "Total",
		cell: (info) => currencyFormatter.format(info.getValue()),
	}),
]);

type CreateOrderDataTableProps = {
	items?: CreateOrderItem[];
};

export function CreateOrderDataTable({
	items = orderItems,
}: CreateOrderDataTableProps) {
	const [copiedCellId, setCopiedCellId] = useState<string | null>(null);

	const table = useTable({
		features,
		data: items,
		columns,
		getRowId: (orderItem) => orderItem.id,
		enableMultiCellRangeSelection: false,
		enableMultiRowSelection: false,
		enableRowRangeSelection: false,
	});

	const gridRef = useRef<HTMLTableElement>(null);

	function openFocusedRowContextMenu() {
		const focusedCell = table.getFocusedCell();
		const grid = gridRef.current;

		if (!focusedCell || !grid) {
			return;
		}

		focusedCell.row.toggleSelected(true);

		const cellElement = Array.from(
			grid.querySelectorAll<HTMLTableCellElement>("[data-cell-id]"),
		).find((element) => element.dataset.cellId === focusedCell.id);

		if (!cellElement) {
			return;
		}

		const bounds = cellElement.getBoundingClientRect();

		cellElement.dispatchEvent(
			new MouseEvent("contextmenu", {
				bubbles: true,
				cancelable: true,
				button: 2,
				clientX: bounds.left + bounds.width / 2,
				clientY: bounds.top + bounds.height / 2,
				view: window,
			}),
		);
	}

	useHotkeys(
		[
			{
				hotkey: "ArrowUp",
				callback: () => {
					setCopiedCellId(null);
					table.resetRowSelection(true);
					table.moveCellSelection("up");
				},
			},
			{
				hotkey: "ArrowDown",
				callback: () => {
					setCopiedCellId(null);
					table.resetRowSelection(true);
					table.moveCellSelection("down");
				},
			},
			{
				hotkey: "ArrowLeft",
				callback: () => {
					setCopiedCellId(null);
					table.resetRowSelection(true);
					table.moveCellSelection("left");
				},
			},
			{
				hotkey: "ArrowRight",
				callback: () => {
					setCopiedCellId(null);
					table.resetRowSelection(true);
					table.moveCellSelection("right");
				},
			},
			{
				hotkey: "Escape",
				callback: () => {
					setCopiedCellId(null);
					table.resetCellSelection(true);
					table.resetRowSelection(true);
				},
			},
			{
				hotkey: "Mod+C",
				callback: () => {
					const cell = table.getFocusedCell();

					if (table.state.cellSelection.length > 0 && cell) {
						navigator.clipboard.writeText(String(cell.getValue() ?? ""));
						setCopiedCellId(cell.id);
					}
				},
			},
			{
				hotkey: "Mod+O",
				callback: openFocusedRowContextMenu,
				options: { preventDefault: true },
			},
		],
		{ target: gridRef },
	);

	return (
		<div className="overflow-hidden rounded border">
			<Table ref={gridRef} role="grid" tabIndex={0}>
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => (
								<TableHead key={header.id}>
									{header.isPlaceholder ? null : (
										<table.FlexRender header={header} />
									)}
								</TableHead>
							))}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{table.getRowModel().rows.length > 0 ? (
						table.getRowModel().rows.map((row) => (
							<table.Subscribe key={row.id} source={table.atoms.cellSelection}>
								<table.Subscribe
									source={table.atoms.rowSelection}
									selector={(selection) => selection?.[row.id] ?? false}
								>
									<ContextMenu>
										<ContextMenuTrigger
											render={
												<TableRow
													className={getRowClassName(row)}
													data-state={
														row.getIsSelected() ? "selected" : undefined
													}
												/>
											}
										>
											{row.getVisibleCells().map((cell) => (
												<TableCell
													key={cell.id}
													className={getCellClassName(
														cell,
														copiedCellId === cell.id,
														row.getIsSelected(),
													)}
													data-cell-id={cell.id}
													onMouseDown={(event) => {
														setCopiedCellId(null);

														if (event.button === 2) {
															row.toggleSelected(true);
														} else {
															table.resetRowSelection(true);
														}

														cell.getSelectionStartHandler()(event);
													}}
												>
													<table.FlexRender cell={cell} />
												</TableCell>
											))}
										</ContextMenuTrigger>
										<ContextMenuContent className="rounded">
											<ContextMenuGroup>
												<ContextMenuItem>Alterar produto</ContextMenuItem>
												<ContextMenuItem>Remover produto</ContextMenuItem>
											</ContextMenuGroup>
										</ContextMenuContent>
									</ContextMenu>
								</table.Subscribe>
							</table.Subscribe>
						))
					) : (
						<TableRow>
							<TableCell className="h-24 text-center" colSpan={columns.length}>
								Nenhum produto adicionado.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}

function getRowClassName(row: Row<DataTableFeatures, CreateOrderItem>) {
	return row.getIsSelected() ? "row-selected" : undefined;
}

function getCellClassName(
	cell: Cell<DataTableFeatures, CreateOrderItem, unknown>,
	isCopied: boolean,
	isRowSelected: boolean,
) {
	if (!cell.getIsSelected()) {
		return "cell";
	}

	return [
		"cell",
		"cell-selected",
		cell.getIsFocused() && !isRowSelected && "cell-focused",
		isCopied && "cell-copied",
	]
		.filter(Boolean)
		.join(" ");
}
