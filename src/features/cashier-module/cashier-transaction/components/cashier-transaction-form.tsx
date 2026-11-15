import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateCashierTransaction } from "../cashier-transaction-hook";
import { cashierTransactionCreateSchema } from "../cashier-transaction-schema";
import type { CashierTransaction } from "../cashier-transaction-type";
export function CashierTransactionForm({
	methods,
	onSaved,
}: {
	methods: { id: string; name: string }[];
	onSaved: (item: CashierTransaction) => void;
}) {
	const [values, setValues] = useState({
		instant: new Date().toISOString().slice(0, 10),
		value: 0,
		transactionMethodForeignId: "",
	});
	const [error, setError] = useState("");
	const create = useCreateCashierTransaction();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = cashierTransactionCreateSchema.safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			const saved = await create.mutateAsync(parsed.data);
			setError("");
			onSaved(saved);
		} catch {
			setError("Não foi possível registrar a movimentação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-3">
					<h2 className="sm:col-span-3 text-lg font-medium">
						Nova movimentação
					</h2>
					<label htmlFor="transaction-date" className="grid gap-1">
						Data
						<Input
							id="transaction-date"
							type="date"
							required
							value={values.instant}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									instant: e.target.value,
								}))
							}
						/>
					</label>
					<label htmlFor="transaction-value" className="grid gap-1">
						Valor
						<Input
							id="transaction-value"
							type="number"
							min="0"
							step="0.01"
							required
							value={values.value}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									value: Number(e.target.value),
								}))
							}
						/>
					</label>
					<label className="grid gap-1">
						Tipo
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={values.transactionMethodForeignId}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									transactionMethodForeignId: e.target.value,
								}))
							}
						>
							<option value="">Selecione</option>
							{methods.map((method) => (
								<option key={method.id} value={method.id}>
									{method.name}
								</option>
							))}
						</select>
					</label>
					{error && (
						<p role="alert" className="text-destructive sm:col-span-3">
							{error}
						</p>
					)}
					<div className="sm:col-span-3">
						<Button type="submit" disabled={create.isPending}>
							{create.isPending ? "Salvando..." : "Registrar movimentação"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
