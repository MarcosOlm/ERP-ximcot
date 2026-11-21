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
import {
	useCreatePartnerItem,
	useUpdatePartnerItem,
} from "../../partner-item/partner-item-hook";
import type { Partner } from "../partner-type";
export function PartnerTypeForm({
	partner,
	types,
	onSaved,
}: {
	partner: Partner;
	types: { id: string; name: string }[];
	onSaved: () => Promise<void>;
}) {
	const [typeId, setTypeId] = useState("");
	const [editingId, setEditingId] = useState<string | null>(null);
	const [error, setError] = useState("");
	const create = useCreatePartnerItem();
	const update = useUpdatePartnerItem();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!typeId) return;
		try {
			if (editingId)
				await update.mutateAsync({
					input: { partnerForeignId: partner.id, partnerTypeForeignId: typeId },
					identity: { id: editingId },
				});
			else
				await create.mutateAsync({
					partnerForeignId: partner.id,
					partnerTypeForeignId: typeId,
				});
			setError("");
			setTypeId("");
			setEditingId(null);
			await onSaved();
		} catch {
			setError("Não foi possível salvar o tipo.");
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
								<FieldLabel htmlFor="partner-type-form-1">Tipo</FieldLabel>
								<SelectCombobox
									id="partner-type-form-1"
									required
									className="h-9 rounded border border-input bg-background px-3"
									value={typeId}
									onChange={(e) => setTypeId(e.target.value)}
								>
									<option value="">Selecione</option>
									{types.map((type) => (
										<option key={type.id} value={type.id}>
											{type.name}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<Button
								type="submit"
								disabled={create.isPending || update.isPending}
							>
								{editingId ? "Salvar tipo" : "Adicionar tipo"}
							</Button>
						</FieldGroup>
					</FieldSet>
				</form>
				{error && <FieldError className="sm:col-span-2">{error}</FieldError>}
				<section>
					<h2 className="font-medium">Tipos vinculados</h2>
					<ul className="grid gap-sm">
						{partner.partnerItems.map((item) => (
							<li
								key={item.id}
								className="flex items-center justify-between border-b py-sm"
							>
								<span>{item.partnerType.name}</span>
								<Button
									type="button"
									variant="outline"
									onClick={() => {
										setEditingId(item.id);
										setTypeId(item.partnerType.id);
									}}
								>
									Alterar
								</Button>
							</li>
						))}
					</ul>
				</section>
			</CardContent>
		</Card>
	);
}
