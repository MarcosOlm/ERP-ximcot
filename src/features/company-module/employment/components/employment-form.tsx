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
import { SelectCombobox } from "#/components/ui/select-combobox";
import type { User } from "#/features/access-module/user/user-type";
import { useCreateEmployment, useUpdateEmployment } from "../employment-hook";
export function EmploymentForm({
	user,
	branches,
	onSaved,
}: {
	user: User;
	branches: { id: string; name: string }[];
	onSaved: () => Promise<void>;
}) {
	const [branchId, setBranchId] = useState("");
	const [error, setError] = useState("");
	const create = useCreateEmployment();
	const update = useUpdateEmployment();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		try {
			await create.mutateAsync({
				userForeignId: user.id,
				branchForeignId: branchId,
			});
			setBranchId("");
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível vincular a filial.");
		}
	}
	async function toggle(branchId: string, isEnable: boolean) {
		try {
			await update.mutateAsync({
				input: { isEnable: !isEnable },
				identity: { userForeignId: user.id, branchForeignId: branchId },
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
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Dados do formulário</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							<Field className="grid flex-1 gap-1">
								<FieldLabel htmlFor="employment-form-1">Filial</FieldLabel>
								<SelectCombobox
									id="employment-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={branchId}
									onChange={(e) => setBranchId(e.target.value)}
								>
									<option value="">Selecione</option>
									{branches.map((item) => (
										<option key={item.id} value={item.id}>
											{item.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Button type="submit" disabled={create.isPending}>
								Vincular filial
							</Button>
						</FieldGroup>
					</FieldSet>
				</form>
				{error && <FieldError className="sm:col-span-2">{error}</FieldError>}
				<ul className="grid gap-sm">
					{user.employments.map((item) => (
						<li
							key={item.branch.id}
							className="flex items-center justify-between border-b py-sm"
						>
							<span>{item.branch.name}</span>
							<Button
								type="button"
								variant="outline"
								disabled={update.isPending}
								onClick={() => void toggle(item.branch.id, item.isEnable)}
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
