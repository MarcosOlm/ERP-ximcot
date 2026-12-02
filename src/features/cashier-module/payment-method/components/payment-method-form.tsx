import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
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
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} forma de pagamento
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="payment-method-method">Nome</FieldLabel>
								<Input
									id="payment-method-method"
									placeholder="Ex.: Pix"
									type="text"
									required
									value={String(values.method ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											method: e.target.value,
										}))
									}
								/>
							</Field>
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
							)}
							<div className="sm:col-span-2">
								<Button
									type="submit"
									disabled={create.isPending || update.isPending}
								>
									{create.isPending || update.isPending
										? "Salvando..."
										: "Salvar"}
								</Button>
							</div>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
