import { type FormEvent, useState } from "react";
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
import { cn } from "#/lib/utils";
import {
	useCreatePartnerItem,
	useUpdatePartnerItem,
} from "../../partner-item/partner-item-hook";
import type { Partner } from "../partner-type";

const partnerTypeNames: Record<string, string> = {
	CLIENT: "Cliente",
	MANUFACTOR: "Fabricante",
	TRANSPORTER: "Transportadora",
	SUPPLIER: "Fornecedor",
};

export function PartnerTypeForm({
	partner,
	types,
	onSaved,
}: {
	partner: Partner;
	types: { id: string; name: string }[];
	onSaved: () => Promise<void>;
}) {
	const [draft, setDraft] = useState<Record<string, boolean>>({});
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const create = useCreatePartnerItem();
	const update = useUpdatePartnerItem();

	function existing(typeId: string) {
		return partner.partnerItems.find((item) => item.partnerType.id === typeId);
	}
	function checked(typeId: string) {
		return draft[typeId] ?? existing(typeId)?.isEnable ?? false;
	}
	const hasChanges = types.some(
		(type) =>
			type.id in draft &&
			draft[type.id] !== (existing(type.id)?.isEnable ?? false),
	);

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const changes = types.flatMap((type) => {
			if (!(type.id in draft)) return [];
			const previous = existing(type.id);
			if (draft[type.id] === (previous?.isEnable ?? false)) return [];
			return [{ type, previous, enabled: draft[type.id] }];
		});
		if (!changes.length) return;
		setSaving(true);
		setError("");
		try {
			const results = await Promise.allSettled(
				changes.map(({ type, previous, enabled }) =>
					previous
						? update.mutateAsync({
								input: {
									partnerForeignId: partner.id,
									partnerTypeForeignId: type.id,
									isEnable: enabled,
								},
								identity: { id: previous.id },
							})
						: create.mutateAsync({
								partnerForeignId: partner.id,
								partnerTypeForeignId: type.id,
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
					for (const item of succeeded) delete next[item.type.id];
					return next;
				});
			}
			if (results.some((result) => result.status === "rejected"))
				setError("Alguns tipos não foram salvos. Tente novamente.");
		} catch {
			setError("Não foi possível atualizar os tipos do parceiro.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-lg">
					<FieldSet>
						<FieldLegend>Tipos do parceiro</FieldLegend>
						<FieldDescription>
							Marque as funções que este parceiro pode exercer.
						</FieldDescription>
						<FieldGroup className="gap-md">
							{types.length === 0 ? (
								<p className="text-sm text-muted-foreground">
									Nenhum tipo de parceiro disponível.
								</p>
							) : (
								<ul className="grid gap-sm" aria-label="Tipos disponíveis">
									{types.map((type) => (
										<li key={type.id}>
											<Field orientation="horizontal">
												<FieldLabel
													htmlFor={`partner-type-${type.id}`}
													className={cn(
														"flex min-h-[4.75rem] w-full cursor-pointer items-center gap-md rounded border border-border bg-card p-md transition-colors hover:border-primary/50 hover:bg-accent/45",
														checked(type.id) && "border-primary bg-accent/45",
													)}
												>
													<Checkbox
														id={`partner-type-${type.id}`}
														checked={checked(type.id)}
														disabled={saving}
														onCheckedChange={(value) =>
															setDraft((current) => ({
																...current,
																[type.id]: value,
															}))
														}
													/>
													<span className="text-sm font-medium text-foreground">
														{partnerTypeNames[type.name.toUpperCase()] ??
															type.name}
													</span>
												</FieldLabel>
											</Field>
										</li>
									))}
								</ul>
							)}
							{error && <FieldError>{error}</FieldError>}
							{types.length > 0 && (
								<Button
									type="submit"
									className="w-fit"
									disabled={saving || !hasChanges}
								>
									{saving ? "Salvando..." : "Salvar tipos"}
								</Button>
							)}
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
