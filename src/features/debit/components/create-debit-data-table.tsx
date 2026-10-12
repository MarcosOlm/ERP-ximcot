import { useHotkeys } from "@tanstack/react-hotkeys";
import {
	type Cell,
	cellSelectionFeature,
	columnVisibilityFeature,
	createColumnHelper,
	metaHelper,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { useRef, useState } from "react";
import { Input } from "#/components/ui/input";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "#/components/ui/table";

type DebitTableMeta = {
	updateDebit: (rowIndex: number, value: number) => void;
};

const features = tableFeatures({
	cellSelectionFeature,
	columnVisibilityFeature,
	tableMeta: metaHelper<DebitTableMeta>(),
});

type DataTableFeatures = typeof features;

type CreateDebit = {
	buyInstallment: number;
	date: string;
};

const initialDebits: CreateDebit[] = [
	{
		buyInstallment: 425.9,
		date: "10/10/2026",
	},
	{
		buyInstallment: 425.9,
		date: "10/11/2026",
	},
	{
		buyInstallment: 425.9,
		date: "10/12/2026",
	},
	{
		buyInstallment: 425.9,
		date: "10/01/2027",
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, CreateDebit>();

const columns = columnHelper.columns([
	columnHelper.accessor("date", {
		header: "Data",
	}),
	columnHelper.accessor("buyInstallment", {
		header: "Valor da parcela",
		cell: (info) => (
			<Input
				aria-label={`Valor da parcela com vencimento em ${info.row.original.date}`}
				className="h-10 border-0 bg-transparent px-2 py-0 shadow-none focus-visible:border-transparent focus-visible:ring-0"
				defaultValue={info.getValue()}
				inputMode="decimal"
				min="0"
				onBlur={(event) => {
					if (Number.isNaN(event.currentTarget.valueAsNumber)) {
						event.currentTarget.value = String(info.getValue());
					}
				}}
				onChange={(event) => {
					const value = event.currentTarget.valueAsNumber;

					if (!Number.isNaN(value)) {
						info.table.options.meta?.updateDebit(info.row.index, value);
					}
				}}
				onKeyDown={(event) => event.stopPropagation()}
				step="0.01"
				type="number"
			/>
		),
	}),
]);

export function CreateDebitDataTable() {
	const [copiedCellId, setCopiedCellId] = useState<string | null>(null);
	const [debits, setDebits] = useState(initialDebits);

	const table = useTable({
		features,
		data: debits,
		columns,
		getRowId: (debit) => debit.date,
		enableMultiCellRangeSelection: false,
		meta: {
			updateDebit: (rowIndex, value) => {
				setDebits((currentDebits) =>
					currentDebits.map((debit, index) =>
						index === rowIndex ? { ...debit, buyInstallment: value } : debit,
					),
				);
			},
		},
	});

	const gridRef = useRef<HTMLTableElement>(null);

	useHotkeys(
		[
			{
				hotkey: "ArrowUp",
				callback: () => {
					setCopiedCellId(null);
					table.moveCellSelection("up");
				},
			},
			{
				hotkey: "ArrowDown",
				callback: () => {
					setCopiedCellId(null);
					table.moveCellSelection("down");
				},
			},
			{
				hotkey: "ArrowLeft",
				callback: () => {
					setCopiedCellId(null);
					table.moveCellSelection("left");
				},
			},
			{
				hotkey: "ArrowRight",
				callback: () => {
					setCopiedCellId(null);
					table.moveCellSelection("right");
				},
			},
			{
				hotkey: "Escape",
				callback: () => {
					setCopiedCellId(null);
					table.resetCellSelection(true);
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
								<TableRow>
									{row.getVisibleCells().map((cell) => (
										<TableCell
											key={cell.id}
											className={`${getCellClassName(
												cell,
												copiedCellId === cell.id,
											)} p-0`}
											data-cell-id={cell.id}
											onMouseDown={(event) => {
												setCopiedCellId(null);
												cell.getSelectionStartHandler()(event);
											}}
										>
											{cell.column.id === "date" ? (
												<div className="flex h-10 items-center px-2">
													<table.FlexRender cell={cell} />
												</div>
											) : (
												<table.FlexRender cell={cell} />
											)}
										</TableCell>
									))}
								</TableRow>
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

function getCellClassName(
	cell: Cell<DataTableFeatures, CreateDebit, unknown>,
	isCopied: boolean,
) {
	// Most cells are unselected, so avoid composing unnecessary classes.
	if (!cell.getIsSelected()) {
		return "cell";
	}

	return [
		"cell",
		"cell-selected",
		cell.getIsFocused() && "cell-focused",
		isCopied && "cell-copied",
	]
		.filter(Boolean)
		.join(" ");
}
