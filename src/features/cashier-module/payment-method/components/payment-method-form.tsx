import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import {
	useCreatePaymentMethod,
	useUpdatePaymentMethod,
} from "../payment-method-hook";
import {
	paymentMethodCreateSchema,
	paymentMethodUpdateSchema,
} from "../payment-method-schema";
import type {
	PaymentMethod,
	PaymentMethodCreateForm,
	PaymentMethodUpdateForm,
} from "../payment-method-type";

export function PaymentMethodForm({ item }: { item?: PaymentMethod }) {
	const navigate = useNavigate();
	const create = useCreatePaymentMethod();
	const update = useUpdatePaymentMethod();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					method: item.method,
				}
			: {
					method: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? paymentMethodUpdateSchema : paymentMethodCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as PaymentMethodUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as PaymentMethodCreateForm);
			await navigate({ to: "/formas-pagamento" });
		} catch {
			setError("Não foi possível salvar forma de pagamento.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						{item ? "Alterar" : "Cadastrar"} forma de pagamento
					</h2>
					<label htmlFor="payment-method-method" className="grid gap-1">
						Nome
						<Input
							id="payment-method-method"
							type="text"
							required
							value={String(values.method ?? "")}
							onChange={(e) =>
								setValues((current) => ({ ...current, method: e.target.value }))
							}
						/>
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
