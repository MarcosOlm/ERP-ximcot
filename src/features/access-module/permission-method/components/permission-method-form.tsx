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
	useCreatePermissionMethod,
	useUpdatePermissionMethod,
} from "../permission-method-hook";
import {
	permissionMethodCreateSchema,
	permissionMethodUpdateSchema,
} from "../permission-method-schema";
import type {
	PermissionMethod,
	PermissionMethodCreateForm,
	PermissionMethodUpdateForm,
} from "../permission-method-type";

export function PermissionMethodForm({ item }: { item?: PermissionMethod }) {
	const navigate = useNavigate();
	const create = useCreatePermissionMethod();
	const update = useUpdatePermissionMethod();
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
			item ? permissionMethodUpdateSchema : permissionMethodCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item)
				await update.mutateAsync({
					input: parsed.data as PermissionMethodUpdateForm,
					identity: { id: item.id },
				});
			else await create.mutateAsync(parsed.data as PermissionMethodCreateForm);
			await navigate({ to: "/metodos-permissao" });
		} catch {
			setError("Não foi possível salvar método de permissão.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<FieldSet className="sm:col-span-2">
						<FieldLegend>
							{item ? "Alterar" : "Cadastrar"} método de permissão
						</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="permission-method-method">Nome</FieldLabel>
								<Input
									id="permission-method-method"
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
