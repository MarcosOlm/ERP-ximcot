import { useHotkeys } from "@tanstack/react-hotkeys";
import {
	type Cell,
	cellSelectionFeature,
	columnVisibilityFeature,
	createColumnHelper,
	type Row,
	rowSelectionFeature,
	type TableFeature,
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

type CreateInvoice = {
	deposit: number;
	code: string;
	description: string;
	aliquotaIpi: number;
	IPI: number;
	aliquotaIcms: number;
	ICMS: number;
};

const createInvoice: CreateInvoice[] = [
	{
		deposit: 1,
		code: "PROD-001",
		description: "Capacete fechado preto fosco",
		aliquotaIpi: 5,
		IPI: 17.45,
		aliquotaIcms: 18,
		ICMS: 62.82,
	},
	{
		deposit: 1,
		code: "PROD-002",
		description: "Óleo lubrificante 10W-40 1L",
		aliquotaIpi: 4,
		IPI: 3.6,
		aliquotaIcms: 18,
		ICMS: 16.2,
	},
	{
		deposit: 2,
		code: "PROD-003",
		description: "Pneu traseiro 140/70-17",
		aliquotaIpi: 8,
		IPI: 38.32,
		aliquotaIcms: 12,
		ICMS: 57.48,
	},
	{
		deposit: 2,
		code: "PROD-004",
		description: "Kit de transmissão completo",
		aliquotaIpi: 6.5,
		IPI: 15.93,
		aliquotaIcms: 12,
		ICMS: 29.4,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, CreateInvoice>();

const columns = columnHelper.columns([
	columnHelper.accessor("deposit", {
		header: "Depósito",
	}),
	columnHelper.accessor("code", {
		header: "Código",
	}),
	columnHelper.accessor("description", {
		header: "Descrição",
	}),
	columnHelper.accessor("aliquotaIpi", {
		header: "Alíquota IPI",
		cell: (info) => `${info.getValue()}%`,
	}),
	columnHelper.accessor("IPI", {
		header: "IPI",
		cell: (info) =>
			info.getValue().toLocaleString("pt-BR", {
				style: "currency",
				currency: "BRL",
			}),
	}),
	columnHelper.accessor("aliquotaIcms", {
		header: "Alíquota ICMS",
		cell: (info) => `${info.getValue()}%`,
	}),
	columnHelper.accessor("ICMS", {
		header: "ICMS",
		cell: (info) =>
			info.getValue().toLocaleString("pt-BR", {
				style: "currency",
				currency: "BRL",
			}),
	}),
]);

export function CreateInvoicesDataTable() {
	const [copiedCellId, setCopiedCellId] = useState<string | null>(null);

	const table = useTable({
		features,
		data: createInvoice,
		columns,
		getRowId: (invoice) => `${invoice.deposit}-${invoice.code}`,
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
							{headerGroup.headers.map((header) => {
								return (
									<TableHead key={header.id}>
										{header.isPlaceholder ? null : (
											<table.FlexRender header={header} />
										)}
									</TableHead>
								);
							})}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{table.getRowModel().rows?.length ? (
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
												<ContextMenuItem>Visualizar produto</ContextMenuItem>
												<ContextMenuItem>Alterar produto</ContextMenuItem>
											</ContextMenuGroup>
										</ContextMenuContent>
									</ContextMenu>
								</table.Subscribe>
							</table.Subscribe>
						))
					) : (
						<TableRow>
							<TableCell colSpan={columns.length} className="h-24 text-center">
								No results.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}

function getRowClassName(row: Row<DataTableFeatures, CreateInvoice>) {
	return row.getIsSelected() ? "row-selected" : undefined;
}

function getCellClassName(
	cell: Cell<
		{
			cellSelectionFeature: TableFeature;
			rowSelectionFeature: TableFeature;
			columnVisibilityFeature: TableFeature;
		},
		CreateInvoice,
		unknown
	>,
	isCopied: boolean,
	isRowSelected: boolean,
) {
	// Most cells are unselected, so avoid composing unnecessary classes.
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
