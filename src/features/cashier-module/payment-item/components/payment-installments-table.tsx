import { addDays, format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { Button } from "#/components/ui/button";
import { Calendar } from "#/components/ui/calendar";
import { Input } from "#/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "#/components/ui/popover";
import { SelectCombobox } from "#/components/ui/select-combobox";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "#/components/ui/table";

export type Installment = {
	id: string;
	value: number;
	date: string;
	methodId: string;
	fixed: boolean;
};

export function makeInstallments(
	totalCents: number,
	count: number,
	methodId: string,
): Installment[] {
	const base = Math.floor(totalCents / count);
	return Array.from({ length: count }, (_, index) => ({
		id: crypto.randomUUID(),
		value: (base + (index < totalCents % count ? 1 : 0)) / 100,
		date: format(addDays(new Date(), index * 30), "yyyy-MM-dd"),
		methodId,
		fixed: false,
	}));
}

export function editInstallmentValue(
	rows: Installment[],
	index: number,
	value: number,
	totalCents: number,
): Installment[] {
	if (!Number.isFinite(value) || value < 0) return rows;
	const releaseIndex =
		rows.findIndex((row, rowIndex) => rowIndex !== index && !row.fixed) === -1
			? index === rows.length - 1
				? rows.length - 2
				: rows.length - 1
			: -1;
	const availableRows = rows.map((row, rowIndex) =>
		rowIndex === releaseIndex ? { ...row, fixed: false } : row,
	);
	const fixedOthers = availableRows.reduce(
		(sum, row, rowIndex) =>
			rowIndex !== index && row.fixed ? sum + Math.round(row.value * 100) : sum,
		0,
	);
	const freeCount = availableRows.filter(
		(row, rowIndex) => rowIndex !== index && !row.fixed,
	).length;
	const cents = freeCount
		? Math.min(Math.round(value * 100), totalCents - fixedOthers)
		: totalCents - fixedOthers;
	if (cents < 0) return rows;
	const remaining = totalCents - fixedOthers - cents;
	const base = freeCount ? Math.floor(remaining / freeCount) : 0;
	let freeIndex = 0;
	return availableRows.map((row, rowIndex) => {
		if (rowIndex === index) return { ...row, value: cents / 100, fixed: true };
		if (row.fixed) return row;
		const next = {
			...row,
			value: (base + (freeIndex < remaining % freeCount ? 1 : 0)) / 100,
		};
		freeIndex += 1;
		return next;
	});
}

export function PaymentInstallmentsTable({
	items,
	methods,
	totalCents,
	disabled,
	onChange,
}: {
	items: Installment[];
	methods: { id: string; method: string }[];
	totalCents: number;
	disabled?: boolean;
	onChange: (items: Installment[]) => void;
}) {
	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>Parcela</TableHead>
					<TableHead>Valor</TableHead>
					<TableHead>Data</TableHead>
					<TableHead>Tipo de pagamento</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{items.map((item, index) => (
					<TableRow key={item.id}>
						<TableCell>{index + 1}</TableCell>
						<TableCell>
							<Input
								aria-label={`Valor da parcela ${index + 1}`}
								type="number"
								min={0}
								max={totalCents / 100}
								step="0.01"
								required
								value={item.value}
								disabled={disabled}
								onChange={(event) =>
									onChange(
										editInstallmentValue(
											items,
											index,
											Number(event.target.value),
											totalCents,
										),
									)
								}
							/>
						</TableCell>
						<TableCell>
							<Popover>
								<PopoverTrigger
									render={
										<Button
											type="button"
											variant="outline"
											disabled={disabled}
										/>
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
												onChange(
													items.map((row, rowIndex) =>
														rowIndex === index
															? { ...row, date: format(date, "yyyy-MM-dd") }
															: row,
													),
												);
										}}
									/>
								</PopoverContent>
							</Popover>
						</TableCell>
						<TableCell>
							<SelectCombobox
								id={`payment-method-${item.id}`}
								required
								disabled={disabled}
								value={item.methodId}
								onChange={(event) =>
									onChange(
										items.map((row, rowIndex) =>
											rowIndex === index
												? { ...row, methodId: event.target.value }
												: row,
										),
									)
								}
							>
								<option value="">Selecione</option>
								{methods.map((method) => (
									<option key={method.id} value={method.id}>
										{method.method}
									</option>
								))}
							</SelectCombobox>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}
