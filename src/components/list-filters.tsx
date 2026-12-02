import { FunnelIcon } from "@phosphor-icons/react";
import { format } from "date-fns";
import { useId, useState } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { NumericInput } from "#/components/ui/numeric-input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "#/components/ui/popover";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { dateSchema } from "#/lib/field-validation";
import type { ListQuery } from "#/lib/list-query";

type FilterField = {
	name: string;
	label: string;
	placeholder?: string;
	type?: "boolean" | "number" | "date";
	options?: { value: string; label: string }[];
};
type FilterValues = Record<string, string | number | boolean | undefined>;
export function useListFilters() {
	const [params, setParams] = useState<ListQuery & FilterValues>({
		page: 1,
		size: 20,
	});
	return {
		params,
		apply: (next: FilterValues) => setParams({ ...next, page: 1, size: 20 }),
		setPage: (page: number) =>
			setParams((current) => ({ ...current, page, size: 20 })),
	};
}
export function ListFilters({
	control,
	fields,
}: {
	control: ReturnType<typeof useListFilters>;
	fields: FilterField[];
}) {
	const id = useId();
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState<Record<string, string>>({});
	const [error, setError] = useState("");
	const change = (name: string, value: string) =>
		setDraft((current) => ({ ...current, [name]: value }));
	const active = fields.filter(
		(field) => control.params[field.name] !== undefined,
	).length;
	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				if (next) {
					setDraft(
						Object.fromEntries(
							fields.map((field) => [
								field.name,
								field.type === "date"
									? control.params[field.name]
										? format(
												new Date(String(control.params[field.name])),
												"yyyy-MM-dd",
											)
										: ""
									: String(control.params[field.name] ?? ""),
							]),
						),
					);
					setError("");
				}
				setOpen(next);
			}}
		>
			<PopoverTrigger render={<Button variant="outline" type="button" />}>
				<FunnelIcon /> Filtros{active ? ` (${active})` : ""}
			</PopoverTrigger>
			<PopoverContent
				align="end"
				className="w-80 max-h-[70vh] overflow-y-auto rounded p-md"
			>
				<form
					className="grid gap-md"
					onSubmit={(event) => {
						event.preventDefault();
						const next: FilterValues = { search: control.params.search };
						for (const field of fields) {
							let value = (draft[field.name] ?? "").trim();
							if (field.name === "document")
								value = value.replace(/[\s./-]/g, "");
							if (!value) continue;
							if (
								field.type === "date" &&
								!dateSchema.safeParse(value).success
							) {
								setError("Informe uma data válida.");
								return;
							}
							if (field.type === "number") {
								const number = Number(value);
								if (
									!/^\d+$/.test(value) ||
									!Number.isSafeInteger(number) ||
									number < 1
								) {
									setError("Informe um número inteiro maior que zero.");
									return;
								}
								next[field.name] = number;
							} else {
								next[field.name] =
									field.type === "boolean" ? value === "true" : value;
							}
						}
						if (
							next.dateFrom &&
							next.dateTo &&
							String(next.dateFrom) > String(next.dateTo)
						) {
							setError("A data inicial deve ser anterior ou igual à final.");
							return;
						}
						for (const field of fields) {
							if (field.type !== "date" || !next[field.name]) continue;
							const time =
								field.name === "dateTo" ? "23:59:59.999" : "00:00:00.000";
							next[field.name] = new Date(
								`${next[field.name]}T${time}`,
							).toISOString();
						}
						control.apply(next);
						setOpen(false);
					}}
				>
					{fields.map((field) => (
						<label
							key={field.name}
							htmlFor={`${id}-${field.name}`}
							className="grid gap-sm text-sm"
						>
							{field.label}
							{field.type === "boolean" || field.options ? (
								<SelectCombobox
									id={`${id}-${field.name}`}
									value={draft[field.name] ?? ""}
									onChange={(event) => change(field.name, event.target.value)}
								>
									<option value="">Todos</option>
									{(
										field.options ?? [
											{ value: "true", label: "Sim" },
											{ value: "false", label: "Não" },
										]
									).map((option) => (
										<option key={option.value} value={option.value}>
											{option.label}
										</option>
									))}
								</SelectCombobox>
							) : field.type === "number" ? (
								<NumericInput
									id={`${id}-${field.name}`}
									min={1}
									placeholder={field.placeholder ?? "Ex.: 12345"}
									value={draft[field.name] ?? ""}
									onChange={(event) => change(field.name, event.target.value)}
								/>
							) : (
								<Input
									id={`${id}-${field.name}`}
									type={field.type ?? "text"}
									placeholder={field.placeholder}
									value={draft[field.name] ?? ""}
									onChange={(event) => change(field.name, event.target.value)}
								/>
							)}
						</label>
					))}
					{error && (
						<p role="alert" className="text-sm text-destructive">
							{error}
						</p>
					)}
					<div className="flex gap-sm">
						<Button
							type="button"
							variant="outline"
							onClick={() => {
								control.apply({ search: control.params.search });
								setOpen(false);
							}}
						>
							Limpar filtros
						</Button>
						<Button type="submit">Aplicar</Button>
					</div>
				</form>
			</PopoverContent>
		</Popover>
	);
}
export function ListPagination({
	control,
	count,
	fetching,
	hasNext = count >= 20,
}: {
	control: ReturnType<typeof useListFilters>;
	count: number;
	fetching: boolean;
	hasNext?: boolean;
}) {
	const page = control.params.page ?? 1;
	return (
		<nav
			aria-label="Paginação"
			className="flex items-center justify-end gap-md py-md"
		>
			<Button
				variant="outline"
				disabled={fetching || page <= 1}
				onClick={() => control.setPage(page - 1)}
			>
				Anterior
			</Button>
			<span className="text-sm" aria-live="polite">
				Página {page}
			</span>
			<Button
				variant="outline"
				disabled={fetching || !hasNext}
				onClick={() => control.setPage(page + 1)}
			>
				Próxima
			</Button>
		</nav>
	);
}
