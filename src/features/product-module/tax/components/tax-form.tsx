import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateTax, useUpdateTax } from "../tax-hook";
import { taxCreateSchema, taxUpdateSchema } from "../tax-schema";
import type { Tax, TaxCreateForm, TaxUpdateForm } from "../tax-type";

export function TaxForm({ item }: { item?: Tax }) {
	const navigate = useNavigate();
	const create = useCreateTax();
	const update = useUpdateTax();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					aliquotaIcms: item.aliquotaIcms,
					aliquotaIpi: item.aliquotaIpi,
					productOrigin: item.productOrigin,
					taxConfiguration: item.taxConfiguration,
				}
			: {
					aliquotaIcms: 0,
					aliquotaIpi: 0,
					productOrigin: "",
					taxConfiguration: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? taxUpdateSchema : taxCreateSchema).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as TaxUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as TaxCreateForm);
			await navigate({ to: "/tributacoes" });
		} catch {
			setError("Não foi possível salvar tributação.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						{item ? "Alterar" : "Cadastrar"} tributação
					</h2>
					<label htmlFor="tax-aliquotaIcms" className="grid gap-1">
						ICMS (%)
						<Input
							id="tax-aliquotaIcms"
							type="number"
							required
							value={String(values.aliquotaIcms ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									aliquotaIcms: Number(e.target.value),
								}))
							}
						/>
					</label>
					<label htmlFor="tax-aliquotaIpi" className="grid gap-1">
						IPI (%)
						<Input
							id="tax-aliquotaIpi"
							type="number"
							required
							value={String(values.aliquotaIpi ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									aliquotaIpi: Number(e.target.value),
								}))
							}
						/>
					</label>
					<label htmlFor="tax-productOrigin" className="grid gap-1">
						Origem
						<Input
							id="tax-productOrigin"
							type="text"
							required
							value={String(values.productOrigin ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									productOrigin: e.target.value,
								}))
							}
						/>
					</label>
					<label htmlFor="tax-taxConfiguration" className="grid gap-1">
						Configuração
						<Input
							id="tax-taxConfiguration"
							type="text"
							required
							value={String(values.taxConfiguration ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									taxConfiguration: e.target.value,
								}))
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
