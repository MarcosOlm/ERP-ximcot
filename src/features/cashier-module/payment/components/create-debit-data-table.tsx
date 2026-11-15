import { createColumnHelper } from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { Input } from "#/components/ui/input";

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

export function CreateDebitDataTable() {
	const [debits, setDebits] = useState(initialDebits);

	const columns = useMemo(
		() =>
			columnHelper.columns([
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
									setDebits((currentDebits) =>
										currentDebits.map((debit, index) =>
											index === info.row.index
												? { ...debit, buyInstallment: value }
												: debit,
										),
									);
								}
							}}
							onKeyDown={(event) => event.stopPropagation()}
							step="0.01"
							type="number"
						/>
					),
				}),
			]),
		[],
	);

	return (
		<DataTable
			columns={columns}
			data={debits}
			emptyMessage="No results."
			getCellClassName={() => "p-0"}
			getRowId={(debit) => debit.date}
			renderCell={(cell, content) =>
				cell.column.id === "date" ? (
					<div className="flex h-10 items-center px-2">{content}</div>
				) : (
					content
				)
			}
			renderContextMenu={() => null}
		/>
	);
}
