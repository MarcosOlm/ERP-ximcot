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
	useCreatePartnerType,
	useUpdatePartnerType,
} from "../partner-type-hook";
import {
	partnerTypeCreateSchema,
	partnerTypeUpdateSchema,
} from "../partner-type-schema";
import type {
	PartnerType,
	PartnerTypeCreateForm,
	PartnerTypeUpdateForm,
} from "../partner-type-type";

export function PartnerTypeForm({ item }: { item?: PartnerType }) {
	const navigate = useNavigate();
	const create = useCreatePartnerType();
	const update = useUpdatePartnerType();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					name: item.name,
				}
			: {
					name: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			item ? partnerTypeUpdateSchema : partnerTypeCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as PartnerTypeUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as PartnerTypeCreateForm);
			await navigate({ to: "/tipos-parceiro" });
		} catch {
			setError("Não foi possível salvar tipo de parceiro.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} tipo de parceiro
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="partner-type-name">Nome</FieldLabel>
								<Input
									id="partner-type-name"
									type="text"
									required
									value={String(values.name ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											name: e.target.value,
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
