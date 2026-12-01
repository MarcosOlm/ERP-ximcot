const dateTimeFormat = new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});

export function formatInstant(value: string | null | undefined) {
	if (!value) return "—";
	const date = /^\d{13}$/.test(value)
		? new Date(Number(value))
		: new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
	return Number.isNaN(date.getTime())
		? "Data inválida"
		: dateTimeFormat.format(date);
}
