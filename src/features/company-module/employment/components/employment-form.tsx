import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { useCreateEmployment, useUpdateEmployment } from "../employment-hook";
import type { User } from "#/features/access-module/user/user-type";
export function EmploymentForm({
	user,
	companies,
	onSaved,
}: {
	user: User;
	companies: { id: string; name: string }[];
	onSaved: () => Promise<void>;
}) {
	const [companyId, setCompanyId] = useState("");
	const [error, setError] = useState("");
	const create = useCreateEmployment();
	const update = useUpdateEmployment();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		try {
			await create.mutateAsync({
				userForeignId: user.id,
				companyForeignId: companyId,
			});
			setCompanyId("");
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível vincular a empresa.");
		}
	}
	async function toggle(companyId: string, isEnable: boolean) {
		try {
			await update.mutateAsync({
				input: { isEnable: !isEnable },
				identity: { userForeignId: user.id, companyForeignId: companyId },
			});
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível alterar o vínculo.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="flex items-end gap-md">
					<label className="grid flex-1 gap-1">
						Empresa
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={companyId}
							onChange={(e) => setCompanyId(e.target.value)}
						>
							<option value="">Selecione</option>
							{companies.map((item) => (
								<option key={item.id} value={item.id}>
									{item.name}
								</option>
							))}
						</select>
					</label>
					<Button type="submit" disabled={create.isPending}>
						Vincular empresa
					</Button>
				</form>
				{error && (
					<p role="alert" className="text-destructive">
						{error}
					</p>
				)}
				<ul className="grid gap-sm">
					{user.employments.map((item) => (
						<li
							key={item.company.id}
							className="flex items-center justify-between border-b py-sm"
						>
							<span>{item.company.name}</span>
							<Button
								type="button"
								variant="outline"
								disabled={update.isPending}
								onClick={() => void toggle(item.company.id, item.isEnable)}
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
