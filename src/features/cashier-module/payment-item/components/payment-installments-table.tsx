import {
	editInstallmentValue,
	type Installment,
} from "../payment-installments";

export {
	editInstallmentValue,
	type Installment,
	makeInstallments,
	removeInstallment,
} from "../payment-installments";

import { createColumnHelper } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { useReadOnly } from "#/components/read-only-scope";
import { Button } from "#/components/ui/button";
import { Calendar } from "#/components/ui/calendar";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import { NumericInput } from "#/components/ui/numeric-input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "#/components/ui/popover";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { parseNumericInput } from "#/lib/field-validation";

const helper = createColumnHelper<DataTableFeatures, Installment>();
const columns = helper.columns([
	helper.display({ id: "number", header: "Parcela" }),
	helper.accessor("value", { header: "Valor" }),
	helper.accessor("date", { header: "Data" }),
	helper.accessor("methodId", { header: "Tipo de pagamento" }),
	helper.accessor("isPaid", { id: "isPaid", header: "Situação" }),
]);

function InstallmentValueInput({
	index,
	value,
	disabled,
	onValueChange,
}: {
	index: number;
	value: number;
	disabled?: boolean;
	onValueChange: (value: number) => void;
}) {
	const [draft, setDraft] = useState<{ text: string; value: number }>();
	return (
		<NumericInput
			aria-label={`Valor da parcela ${index + 1}`}
			placeholder="Ex.: 50,00"
			decimal
			required
			value={draft?.value === value && !disabled ? draft.text : value}
			disabled={disabled}
			onChange={(event) => {
				const text = event.currentTarget.value;
				const next = parseNumericInput(text);
				if (next === undefined || !Number.isFinite(next)) {
					setDraft({ text, value });
					return;
				}
				setDraft({ text, value: next });
				onValueChange(next);
			}}
		/>
	);
}

export function PaymentInstallmentsTable({
	items,
	methods,
	totalCents,
	disabled,
	showStatus = false,
	onChange,
	onDelete,
}: {
	items: Installment[];
	methods: { id: string; method: string }[];
	totalCents: number;
	disabled?: boolean;
	showStatus?: boolean;
	onChange: (items: Installment[]) => void;
	onDelete?: (item: Installment) => void;
}) {
	const readOnly = useReadOnly();
	const locked = disabled || readOnly;
	function change(id: string, values: Partial<Installment>) {
		onChange(
			items.map((item) => (item.id === id ? { ...item, ...values } : item)),
		);
	}
	return (
		<DataTable
			columns={
				showStatus
					? columns
					: columns.filter((column) => column.id !== "isPaid")
			}
			data={items}
			getRowId={(item) => item.id}
			emptyMessage="Nenhuma parcela. Informe a quantidade para gerar parcelas."
			renderContextMenu={(item) =>
				!readOnly && onDelete ? (
					<ContextMenuGroup>
						<ContextMenuItem
							variant="destructive"
							disabled={locked}
							onClick={() => onDelete(item)}
						>
							Excluir parcela
						</ContextMenuItem>
					</ContextMenuGroup>
				) : null
			}
			renderCell={(cell) => {
				const item = cell.row.original;
				const index = cell.row.index;
				switch (cell.column.id) {
					case "number":
						return index + 1;
					case "value":
						return (
							<InstallmentValueInput
								index={index}
								value={item.value}
								disabled={locked}
								onValueChange={(value) =>
									onChange(
										editInstallmentValue(items, index, value, totalCents),
									)
								}
							/>
						);
					case "date":
						return (
							<Popover>
								<PopoverTrigger
									render={
										<Button type="button" variant="outline" disabled={locked} />
									}
								>
									<CalendarIcon />
									{format(parseISO(item.date), "dd/MM/yyyy")}
								</PopoverTrigger>
								<PopoverContent>
									<Calendar
										mode="single"
										selected={parseISO(item.date)}
										locale={ptBR}
										onSelect={(date) => {
											if (date)
												change(item.id, { date: format(date, "yyyy-MM-dd") });
										}}
									/>
								</PopoverContent>
							</Popover>
						);
					case "methodId":
						return (
							<SelectCombobox
								id={`payment-method-${item.id}`}
								required
								disabled={locked}
								value={item.methodId}
								onChange={(event) =>
									change(item.id, { methodId: event.target.value })
								}
							>
								<option value="">Selecione</option>
								{methods.map((method) => (
									<option key={method.id} value={method.id}>
										{method.method}
									</option>
								))}
							</SelectCombobox>
						);
					case "isPaid":
						return (
							<SelectCombobox
								aria-label={`Situação da parcela ${index + 1}`}
								value={item.isPaid ?? "false"}
								disabled={locked}
								onChange={(event) =>
									change(item.id, { isPaid: event.target.value })
								}
							>
								<option value="false">Pendente</option>
								<option value="true">Pago</option>
							</SelectCombobox>
						);
					default:
						return null;
				}
			}}
		/>
	);
}
