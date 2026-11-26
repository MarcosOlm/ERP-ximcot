import { addDays, format } from "date-fns";

export type Installment = {
	id: string;
	value: number;
	date: string;
	methodId: string;
	fixed: boolean;
	isPaid?: string;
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

export function removeInstallment(
	items: Installment[],
	id: string,
	totalCents: number,
): Installment[] {
	const remaining = items.filter((item) => item.id !== id);
	if (!remaining.length || remaining.length === items.length) return remaining;
	if (remaining.every((item) => item.fixed)) {
		remaining[remaining.length - 1] = {
			...remaining[remaining.length - 1],
			fixed: false,
		};
	}
	const fixedCents = remaining.reduce(
		(sum, item) => sum + (item.fixed ? Math.round(item.value * 100) : 0),
		0,
	);
	const freeCount = remaining.filter((item) => !item.fixed).length;
	const available = totalCents - fixedCents;
	const base = Math.floor(available / freeCount);
	let freeIndex = 0;
	return remaining.map((item) => {
		if (item.fixed) return item;
		return {
			...item,
			value: (base + (freeIndex++ < available % freeCount ? 1 : 0)) / 100,
		};
	});
}
