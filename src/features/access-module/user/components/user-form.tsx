import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateUser, useUpdateUser } from "../user-hook";
import { userCreateSchema, userUpdateSchema } from "../user-schema";
import type { User, UserCreateForm, UserUpdateForm } from "../user-type";

export function UserForm({
	item,
	onSaved,
}: {
	item?: User;
	onSaved?: () => Promise<void>;
}) {
	const navigate = useNavigate();
	const create = useCreateUser();
	const update = useUpdateUser();
	const [values, setValues] = useState<
		Record<string, string | number | boolean | null>
	>(() =>
		item
			? {
					username: item.username,
					document: item.document,
					email: item.email,
					telephone: item.telephone,
					password: "",
				}
			: {
					username: "",
					document: "",
					email: "",
					telephone: "",
					password: "",
				},
	);
	const [error, setError] = useState("");
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (item ? userUpdateSchema : userCreateSchema).safeParse(
			values,
		);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			return;
		}
		try {
			if (item) {
				await update.mutateAsync({
					input: parsed.data as UserUpdateForm,
					identity: { id: item.id },
				});
				await onSaved?.();
			} else {
				const saved = await create.mutateAsync(parsed.data as UserCreateForm);
				await navigate({ to: "/usuarios/$id", params: { id: saved.id } });
			}
		} catch {
			setError("Não foi possível salvar usuário.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
					<h2 className="sm:col-span-2 text-lg font-medium">
						{item ? "Alterar" : "Cadastrar"} usuário
					</h2>
					<label htmlFor="user-username" className="grid gap-1">
						Usuário
						<Input
							id="user-username"
							type="text"
							required
							value={String(values.username ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									username: e.target.value,
								}))
							}
						/>
					</label>
					<label htmlFor="user-document" className="grid gap-1">
						Documento
						<Input
							id="user-document"
							type="text"
							required
							value={String(values.document ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									document: e.target.value,
								}))
							}
						/>
					</label>
					<label htmlFor="user-email" className="grid gap-1">
						E-mail
						<Input
							id="user-email"
							type="email"
							required
							value={String(values.email ?? "")}
							onChange={(e) =>
								setValues((current) => ({ ...current, email: e.target.value }))
							}
						/>
					</label>
					<label htmlFor="user-telephone" className="grid gap-1">
						Telefone
						<Input
							id="user-telephone"
							type="text"
							required
							value={String(values.telephone ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									telephone: e.target.value,
								}))
							}
						/>
					</label>
					<label htmlFor="user-password" className="grid gap-1">
						Senha
						<Input
							id="user-password"
							type="password"
							required={!item}
							value={String(values.password ?? "")}
							onChange={(e) =>
								setValues((current) => ({
									...current,
									password: e.target.value,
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
