import { useQuery } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useReadOnly } from "#/components/read-only-scope";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Checkbox } from "#/components/ui/checkbox";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import type { User } from "#/features/access-module/user/user-type";
import { branchsOptions } from "#/features/company-module/branch/branch-hook";
import { cn } from "#/lib/utils";
import { useCreateEmployment, useUpdateEmployment } from "../employment-hook";

export function EmploymentForm({
	user,
	onSaved,
}: {
	user: User;
	onSaved: () => Promise<void>;
}) {
	const readOnly = useReadOnly();
	const branches = useQuery({ ...branchsOptions(), enabled: !readOnly });
	const [draft, setDraft] = useState<Record<string, boolean>>({});
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const create = useCreateEmployment();
	const update = useUpdateEmployment();
	const items = readOnly
		? user.employments.map((employment) => ({
				...employment.branch,
				branchOrder: "",
			}))
		: (branches.data ?? []);
	const showItems = readOnly || branches.isSuccess;

	function existing(branchId: string) {
		return user.employments.find((item) => item.branch.id === branchId);
	}
	function checked(branchId: string) {
		return draft[branchId] ?? existing(branchId)?.isEnable ?? false;
	}
	const hasChanges = items.some(
		(branch) =>
			branch.id in draft &&
			draft[branch.id] !== (existing(branch.id)?.isEnable ?? false),
	);
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const changes = items.flatMap((branch) => {
			if (!(branch.id in draft)) return [];
			const previous = existing(branch.id);
			if (draft[branch.id] === (previous?.isEnable ?? false)) return [];
			return [{ branchId: branch.id, previous, enabled: draft[branch.id] }];
		});
		if (!changes.length) return;
		setSaving(true);
		setError("");
		try {
			const results = await Promise.allSettled(
				changes.map(({ branchId, previous, enabled }) =>
					previous
						? update.mutateAsync({
								input: { isEnable: enabled },
								identity: { userForeignId: user.id, branchForeignId: branchId },
							})
						: create.mutateAsync({
								userForeignId: user.id,
								branchForeignId: branchId,
							}),
				),
			);
			const succeeded = changes.filter(
				(_, index) => results[index].status === "fulfilled",
			);
			if (succeeded.length) {
				await onSaved();
				setDraft((current) => {
					const next = { ...current };
					for (const item of succeeded) delete next[item.branchId];
					return next;
				});
			}
			if (results.some((result) => result.status === "rejected"))
				setError("Alguns vínculos não foram salvos. Tente novamente.");
		} catch {
			setError("Não foi possível atualizar as filiais.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-lg">
					<FieldSet>
						<FieldLegend>Filiais</FieldLegend>
						<FieldDescription>
							Marque as filiais às quais este usuário terá acesso.
						</FieldDescription>
						<FieldGroup className="gap-md">
							{!readOnly && branches.isPending && (
								<p className="text-sm text-muted-foreground">
									Carregando filiais...
								</p>
							)}
							{!readOnly && branches.isError && (
								<div className="grid gap-sm">
									<FieldError>Não foi possível carregar as filiais.</FieldError>
									<Button
										type="button"
										variant="outline"
										className="w-fit"
										onClick={() => void branches.refetch()}
									>
										Tentar novamente
									</Button>
								</div>
							)}
							{showItems && items.length === 0 && (
								<p className="text-sm text-muted-foreground">
									Nenhuma filial disponível.
								</p>
							)}
							{showItems && items.length > 0 && (
								<ul className="grid gap-sm" aria-label="Filiais disponíveis">
									{items.map((branch) => (
										<li key={branch.id}>
											<Field orientation="horizontal">
												<FieldLabel
													className={cn(
														"flex w-full min-h-[4.75rem] cursor-pointer items-center gap-md rounded border border-border bg-card p-md transition-colors hover:border-primary/50 hover:bg-accent/45",
														checked(branch.id) && "border-primary bg-accent/45",
													)}
												>
													<Checkbox
														checked={checked(branch.id)}
														onCheckedChange={(value) =>
															setDraft((current) => ({
																...current,
																[branch.id]: value,
															}))
														}
														disabled={saving}
													/>
													<span className="flex size-xl shrink-0 items-center justify-center rounded bg-secondary text-muted-foreground">
														<Building2
															aria-hidden="true"
															className="size-md"
															strokeWidth={1.8}
														/>
													</span>
													<span className="min-w-0 flex-1">
														<span className="block truncate text-sm font-medium text-foreground">
															{branch.name}
														</span>
														<span className="mt-0.5 block truncate text-xs text-muted-foreground">
															{branch.branchOrder &&
																`Filial ${branch.branchOrder}`}
														</span>
													</span>
												</FieldLabel>
											</Field>
										</li>
									))}
								</ul>
							)}
							{error && <FieldError>{error}</FieldError>}
							{showItems && items.length > 0 && (
								<Button
									type="submit"
									className="w-fit"
									disabled={saving || !hasChanges}
								>
									{saving ? "Salvando..." : "Salvar filiais"}
								</Button>
							)}
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
