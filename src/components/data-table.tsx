import { useHotkeys } from "@tanstack/react-hotkeys";
import {
	type Cell,
	cellSelectionFeature,
	columnVisibilityFeature,
	type Row,
	type RowData,
	rowSelectionFeature,
	type TableOptions,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { type ReactNode, useRef, useState } from "react";
import {
	ContextMenu,
	ContextMenuContent,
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

export const dataTableFeatures = tableFeatures({
	cellSelectionFeature,
	rowSelectionFeature,
	columnVisibilityFeature,
});

export type DataTableFeatures = typeof dataTableFeatures;

type DataTableCell<TData extends RowData> = Cell<
	DataTableFeatures,
	TData,
	unknown
>;

type DataTableProps<TData extends RowData> = {
	columns: TableOptions<DataTableFeatures, TData>["columns"];
	data: TData[];
	emptyMessage?: string;
	getCellClassName?: (cell: DataTableCell<TData>) => string | undefined;
	getRowId: NonNullable<TableOptions<DataTableFeatures, TData>["getRowId"]>;
	renderCell?: (cell: DataTableCell<TData>, content: ReactNode) => ReactNode;
	renderContextMenu: (item: TData) => ReactNode;
};

export function DataTable<TData extends RowData>({
	columns,
	data,
	emptyMessage = "Nenhum resultado encontrado.",
	getCellClassName: getAdditionalCellClassName,
	getRowId,
	renderCell,
	renderContextMenu,
}: DataTableProps<TData>) {
	const [copiedCellId, setCopiedCellId] = useState<string | null>(null);

	const table = useTable({
		features: dataTableFeatures,
		data,
		columns,
		getRowId,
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

		const contextMenu = renderContextMenu(focusedCell.row.original);

		if (contextMenu == null || contextMenu === false) {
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

	function renderCells(
		row: Row<DataTableFeatures, TData>,
		hasContextMenu: boolean,
	) {
		return row.getVisibleCells().map((cell) => {
			const content = <table.FlexRender cell={cell} />;
			const className = getCellClassName(
				cell,
				copiedCellId === cell.id,
				row.getIsSelected(),
				getAdditionalCellClassName?.(cell),
			);

			return (
				<TableCell
					key={cell.id}
					className={className}
					data-cell-id={cell.id}
					onMouseDown={(event) => {
						setCopiedCellId(null);

						if (hasContextMenu && event.button === 2) {
							row.toggleSelected(true);
						} else if (hasContextMenu) {
							table.resetRowSelection(true);
						}

						cell.getSelectionStartHandler()(event);
					}}
				>
					{renderCell ? renderCell(cell, content) : content}
				</TableCell>
			);
		});
	}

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
									{(() => {
										const contextMenu = renderContextMenu(row.original);

										if (contextMenu == null || contextMenu === false) {
											return <TableRow>{renderCells(row, false)}</TableRow>;
										}

										return (
											<ContextMenu>
												<ContextMenuTrigger
													render={
														<TableRow
															className={
																row.getIsSelected() ? "row-selected" : undefined
															}
															data-state={
																row.getIsSelected() ? "selected" : undefined
															}
														/>
													}
												>
													{renderCells(row, true)}
												</ContextMenuTrigger>
												<ContextMenuContent className="rounded">
													{contextMenu}
												</ContextMenuContent>
											</ContextMenu>
										);
									})()}
								</table.Subscribe>
							</table.Subscribe>
						))
					) : (
						<TableRow>
							<TableCell className="h-24 text-center" colSpan={columns.length}>
								{emptyMessage}
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}

function getCellClassName<TData extends RowData>(
	cell: DataTableCell<TData>,
	isCopied: boolean,
	isRowSelected: boolean,
	additionalClassName?: string,
) {
	return [
		"cell",
		cell.getIsSelected() && "cell-selected",
		cell.getIsFocused() && !isRowSelected && "cell-focused",
		isCopied && "cell-copied",
		additionalClassName,
	]
		.filter(Boolean)
		.join(" ");
}
