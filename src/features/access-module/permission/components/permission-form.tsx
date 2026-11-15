import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { useCreatePermission, useUpdatePermission } from "../permission-hook";
import type { User } from "#/features/access-module/user/user-type";
export function PermissionForm({
	user,
	modules,
	methods,
	onSaved,
}: {
	user: User;
	modules: { id: string; applicationModule: string }[];
	methods: { id: string; method: string }[];
	onSaved: () => Promise<void>;
}) {
	const [moduleId, setModuleId] = useState("");
	const [methodId, setMethodId] = useState("");
	const [error, setError] = useState("");
	const create = useCreatePermission();
	const update = useUpdatePermission();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		try {
			await create.mutateAsync({
				userForeignId: user.id,
				moduleForeignId: moduleId,
				permissionMethodForeignId: methodId,
				isEnable: true,
			});
			setModuleId("");
			setMethodId("");
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível adicionar a permissão.");
		}
	}
	async function toggle(moduleId: string, methodId: string, isEnable: boolean) {
		try {
			await update.mutateAsync({
				input: { isEnable: !isEnable },
				identity: {
					userForeignId: user.id,
					moduleForeignId: moduleId,
					permissionMethodForeignId: methodId,
				},
			});
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível alterar a permissão.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="grid gap-md sm:grid-cols-3">
					<h2 className="sm:col-span-3 text-lg font-medium">Permissões</h2>
					<label className="grid gap-1">
						Módulo
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={moduleId}
							onChange={(e) => setModuleId(e.target.value)}
						>
							<option value="">Selecione</option>
							{modules.map((item) => (
								<option key={item.id} value={item.id}>
									{item.applicationModule}
								</option>
							))}
						</select>
					</label>
					<label className="grid gap-1">
						Método
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={methodId}
							onChange={(e) => setMethodId(e.target.value)}
						>
							<option value="">Selecione</option>
							{methods.map((item) => (
								<option key={item.id} value={item.id}>
									{item.method}
								</option>
							))}
						</select>
					</label>
					<div className="self-end">
						<Button type="submit" disabled={create.isPending}>
							Adicionar
						</Button>
					</div>
				</form>
				{error && (
					<p role="alert" className="text-destructive">
						{error}
					</p>
				)}
				<ul className="grid gap-sm">
					{user.permissions.map((item) => (
						<li
							key={`${item.module.id}-${item.permissionMethod.id}`}
							className="flex items-center justify-between border-b py-sm"
						>
							<span>
								{item.module.applicationModule} · {item.permissionMethod.method}
							</span>
							<Button
								type="button"
								variant="outline"
								disabled={update.isPending}
								onClick={() =>
									void toggle(
										item.module.id,
										item.permissionMethod.id,
										item.isEnable,
									)
								}
							>
								{item.isEnable ? "Desativar" : "Ativar"}
							</Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
