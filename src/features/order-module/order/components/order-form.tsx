import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { useCreateOrder, useUpdateOrder } from "../order-hook";
import { orderCreateSchema, orderUpdateSchema } from "../order-schema";
import type { Order, OrderCreateForm, OrderUpdateForm } from "../order-type";
type Choice = { id: string; name: string };
type Props = {
	order?: Order;
	sellers: Choice[];
	clients: Choice[];
	operations: Choice[];
	branches: Choice[];
	onSaved: (order: Order) => void;
	registerSubmit: (submit: (() => Promise<void>) | null) => void;
	onFailed: () => void;
};
export function OrderForm({
	order,
	sellers,
	clients,
	operations,
	branches,
	onSaved,
	registerSubmit,
	onFailed,
}: Props) {
	const formRef = useRef<HTMLFormElement>(null);
	useEffect(() => {
		registerSubmit(async () => {
			if (!formRef.current?.reportValidity())
				throw new Error("Campos obrigatórios");
			formRef.current.requestSubmit();
		});
		return () => registerSubmit(null);
	}, [registerSubmit]);
	const [values, setValues] = useState<OrderUpdateForm>({
		sellerForeignId: order?.sellerForeignId ?? "",
		clientForeignId: order?.clientForeignId ?? "",
		operationForeignId: order?.operationForeignId ?? "",
		branchForeignId: order?.branchForeignId ?? "",
		invoiceForeignId: order?.invoiceForeignId ?? null,
	});
	const [error, setError] = useState("");
	const create = useCreateOrder();
	const update = useUpdateOrder();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (order ? orderUpdateSchema : orderCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			onFailed();
			return;
		}
		try {
			const saved = order
				? await update.mutateAsync({
						input: parsed.data as OrderUpdateForm,
						identity: { id: order.id },
					})
				: await create.mutateAsync(parsed.data as OrderCreateForm);
			onSaved({ ...saved, branchForeignId: values.branchForeignId });
			setError("");
		} catch {
			setError("Não foi possível salvar o orçamento.");
			onFailed();
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form
					ref={formRef}
					onSubmit={submit}
					className="grid gap-md sm:grid-cols-2"
				>
					<h2 className="sm:col-span-2 text-lg font-medium">Dados gerais</h2>
					{(
						[
							["sellerForeignId", "Vendedor", sellers],
							["clientForeignId", "Cliente", clients],
							["operationForeignId", "Operação", operations],
							["branchForeignId", "Filial", branches],
						] as const
					).map(([key, label, choices]) => (
						<label key={key} className="grid gap-1">
							{label}
							<select
								required
								className="h-9 rounded border border-input bg-background px-3"
								value={values[key]}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										[key]: e.target.value,
									}))
								}
							>
								<option value="">Selecione</option>
								{choices.map((item) => (
									<option key={item.id} value={item.id}>
										{item.name}
									</option>
								))}
							</select>
						</label>
					))}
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
							{create.isPending || update.isPending
								? "Salvando..."
								: "Salvar orçamento"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
