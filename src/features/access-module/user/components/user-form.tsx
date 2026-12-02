import { type FormEvent, useEffect, useRef, useState } from "react";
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
import { useCreateUser, useUpdateUser } from "../user-hook";
import { userCreateSchema, userUpdateSchema } from "../user-schema";
import type { User, UserCreateForm, UserUpdateForm } from "../user-type";

export function UserForm({
	item,
	onSaved,
	registerSubmit,
	onFailed,
}: {
	item?: User;
	onSaved?: (user: User) => void | Promise<void>;
	registerSubmit?: (submit: (() => Promise<void>) | null) => void;
	onFailed?: () => void;
}) {
	const formRef = useRef<HTMLFormElement>(null);
	useEffect(() => {
		registerSubmit?.(async () => {
			if (!formRef.current?.reportValidity())
				throw new Error("Campos obrigatórios");
			formRef.current.requestSubmit();
		});
		return () => registerSubmit?.(null);
	}, [registerSubmit]);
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
			onFailed?.();
			return;
		}
		try {
			const saved = item
				? await update.mutateAsync({
						input: parsed.data as UserUpdateForm,
						identity: { id: item.id },
					})
				: await create.mutateAsync(parsed.data as UserCreateForm);
			setError("");
			await onSaved?.(saved);
		} catch {
			setError("Não foi possível salvar usuário.");
			onFailed?.();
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
					<FieldSet className="sm:col-span-2">
						<FieldLegend>{item ? "Alterar" : "Cadastrar"} usuário</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid gap-1">
								<FieldLabel htmlFor="user-username">Usuário</FieldLabel>
								<Input
									id="user-username"
									placeholder="Nome de usuário"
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
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="user-document">Documento</FieldLabel>
								<Input
									id="user-document"
									placeholder="CPF ou CNPJ"
									mask="document"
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
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="user-email">E-mail</FieldLabel>
								<Input
									id="user-email"
									placeholder="nome@empresa.com.br"
									type="email"
									required
									value={String(values.email ?? "")}
									onChange={(e) =>
										setValues((current) => ({
											...current,
											email: e.target.value,
										}))
									}
								/>
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="user-telephone">Telefone</FieldLabel>
								<Input
									id="user-telephone"
									placeholder="(81) 91234-5678"
									mask="telephone"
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
							</Field>
							<Field className="grid gap-1">
								<FieldLabel htmlFor="user-password">Senha</FieldLabel>
								<Input
									id="user-password"
									placeholder={
										item ? "Nova senha (opcional)" : "Digite uma senha"
									}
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
