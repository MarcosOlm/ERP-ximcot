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
import { useCreateModule, useUpdateModule } from "../module-hook";
import { moduleCreateSchema, moduleUpdateSchema } from "../module-schema";
import type {
	Module,
	ModuleCreateForm,
	ModuleUpdateForm,
} from "../module-type";

export function ModuleForm({ item }: { item?: Module }) {
	const navigate = useNavigate();
	const create = useCreateModule();
	const update = useUpdateModule();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					applicationModule: item.applicationModule,
				}
			: {
					applicationModule: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? moduleUpdateSchema : moduleCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as ModuleUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as ModuleCreateForm);
			await navigate({ to: "/modulos" });
		} catch {
			setError("Não foi possível salvar módulo.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} módulo</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="module-applicationModule">Nome</FieldLabel>
								<Input
									id="module-applicationModule"
									type="text"
									required
									value={String(values.applicationModule ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											applicationModule: e.target.value,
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
