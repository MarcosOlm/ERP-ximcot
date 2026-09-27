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

type Company = {
	id: string;
	name: string;
	root: string;
};

const companies: Company[] = [
	{ id: "empresa-1", name: "Ximcot Comércio", root: "12.345.678/0001-90" },
	{ id: "empresa-2", name: "MusicPro João Pessoa", root: "23.456.789/0001-01" },
	{ id: "empresa-3", name: "Som & Luz Recife", root: "34.567.890/0001-12" },
	{ id: "empresa-4", name: "Áudio Brasil", root: "45.678.901/0001-23" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Company>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
	columnHelper.accessor("root", {
		header: "CNPJ",
	}),
]);

export function CompanyDataTable() {
	const [copiedCellId, setCopiedCellId] = useState<string | null>(null);

	const table = useTable({
		features,
		data: companies,
		columns,
		getRowId: (company) => company.id,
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
												<ContextMenuItem>Alterar empresa</ContextMenuItem>
												<ContextMenuItem>Visualizar filiais</ContextMenuItem>
											</ContextMenuGroup>
										</ContextMenuContent>
									</ContextMenu>
								</table.Subscribe>
							</table.Subscribe>
						))
					) : (
						<TableRow>
							<TableCell className="h-24 text-center" colSpan={columns.length}>
								Nenhum resultado encontrado.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}

function getRowClassName(row: Row<DataTableFeatures, Company>) {
	return row.getIsSelected() ? "row-selected" : undefined;
}

function getCellClassName(
	cell: Cell<DataTableFeatures, Company, unknown>,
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
