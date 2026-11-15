import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import {
	useCreateTransactionMethod,
	useUpdateTransactionMethod,
} from "../transaction-method-hook";
import {
	transactionMethodCreateSchema,
	transactionMethodUpdateSchema,
} from "../transaction-method-schema";
import type {
	TransactionMethod,
	TransactionMethodCreateForm,
	TransactionMethodUpdateForm,
} from "../transaction-method-type";

export function TransactionMethodForm({ item }: { item?: TransactionMethod }) {
	const navigate = useNavigate();
	const create = useCreateTransactionMethod();
	const update = useUpdateTransactionMethod();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
					isIncome: item.isIncome,
					isNegative: item.isNegative,
				}
			: {
					name: "",
					isIncome: false,
					isNegative: false,
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? transactionMethodUpdateSchema : transactionMethodCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as TransactionMethodUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as TransactionMethodCreateForm);
			await navigate({ to: "/frente-caixa/tipos-movimentacao" });
		} catch {
			setError("Não foi possível salvar tipo de movimentação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						{item ? "Alterar" : "Cadastrar"} tipo de movimentação
					</h2>
					<label htmlFor="transaction-method-name" className="grid gap-1">
						Nome
						<Input
							id="transaction-method-name"
							type="text"
							required
							value={String(values.name ?? "")}
							onChange={(e) =>
								setValues((current) => ({ ...current, name: e.target.value }))
							}
						/>
					</label>
					<label className="flex items-center gap-sm">
						<input
							type="checkbox"
							checked={Boolean(values.isIncome)}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									isIncome: e.target.checked,
								}))
							}
						/>
						Entrada
					</label>
					<label className="flex items-center gap-sm">
						<input
							type="checkbox"
							checked={Boolean(values.isNegative)}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									isNegative: e.target.checked,
								}))
							}
						/>
						Valor negativo
					</label>
					{error && (
						<p role="alert" className="text-destructive sm:col-span-2">
							{error}
						</p>
					)}
					<div className="sm:col-span-2">
						<Button
							type="submit"
							disabled={create.isPending || update.isPending}
						>
							{create.isPending || update.isPending ? "Salvando..." : "Salvar"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
