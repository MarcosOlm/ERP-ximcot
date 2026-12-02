import { z } from "zod";

export function parseNumericInput(value: string) {
	if (value === "") return undefined;
	if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(value)) return NaN;
	return Number(value.replace(",", "."));
}

// Accept the same formatted numeric fields as the backend, then send digits only.
export const digitsSchema = z
	.string()
	.trim()
	.regex(/^[\d\s()./+-]+$/, "Use apenas números e pontuação")
	.transform((value) => value.replace(/\D/g, ""))
	.pipe(z.string().min(1, "Informe ao menos um número"));
export const documentSchema = digitsSchema.refine(
	(value) => value.length === 11 || value.length === 14,
	"Informe um CPF com 11 dígitos ou CNPJ com 14 dígitos",
);
export const telephoneSchema = digitsSchema.refine(
	(value) =>
		value.length === 10 ||
		value.length === 11 ||
		(value.startsWith("55") && (value.length === 12 || value.length === 13)),
	"Informe DDD e telefone com 10 ou 11 dígitos",
);
export const optionalTelephoneSchema = z
	.union([z.literal(""), telephoneSchema])
	.nullable();
export const emailSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.email("E-mail inválido"));
export const optionalEmailSchema = z
	.union([z.literal(""), emailSchema])
	.nullable();
export const cnpjRootSchema = digitsSchema.pipe(
	z.string().length(8, "A raiz do CNPJ deve ter 8 dígitos"),
);
export const cnpjSchema = digitsSchema.pipe(
	z.string().length(14, "O CNPJ deve ter 14 dígitos"),
);

export function isValidDate(value: string) {
	if (!value.trim()) return false;
	if (/^\d{13}$/.test(value))
		return !Number.isNaN(new Date(Number(value)).getTime());
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return false;
	const calendar = /^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(value);
	if (!calendar) return false;
	const [, year, month, day] = calendar;
	const check = new Date(`${year}-${month}-${day}T00:00:00Z`);
	return (
		check.getUTCFullYear() === Number(year) &&
		check.getUTCMonth() + 1 === Number(month) &&
		check.getUTCDate() === Number(day)
	);
}
export const dateSchema = z
	.string()
	.min(1, "Campo obrigatório")
	.refine(isValidDate, "Data inválida");
