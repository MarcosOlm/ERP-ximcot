import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	useCreateInvoicePartners,
	useUpdateInvoicePartners,
} from "../invoice-partners-hook";
import type { InvoicePartners } from "../invoice-partners-type";
export function InvoicePartnersForm({
	invoiceId,
	partners,
	links,
	onSaved,
}: {
	invoiceId: string;
	partners: { id: string; name: string }[];
	links: InvoicePartners[];
	onSaved: () => Promise<void>;
}) {
	const [partnerId, setPartnerId] = useState("");
	const [editingId, setEditingId] = useState<string | null>(null);
	const [error, setError] = useState("");
	const create = useCreateInvoicePartners();
	const update = useUpdateInvoicePartners();
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		try {
			if (editingId)
				await update.mutateAsync({
					input: { inoviceForeignId: invoiceId, partnerForeignId: partnerId },
					identity: { id: editingId },
				});
			else
				await create.mutateAsync({
					inoviceForeignId: invoiceId,
					partnerForeignId: partnerId,
				});
			setPartnerId("");
			setEditingId(null);
			setError("");
			await onSaved();
		} catch {
			setError("Não foi possível salvar o parceiro.");
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent className="grid gap-lg">
				<form onSubmit={submit} className="flex items-end gap-md">
					<label className="grid flex-1 gap-1">
						Parceiro
						<select
							required
							className="h-9 rounded border border-input bg-background px-3"
							value={partnerId}
							onChange={(e) => setPartnerId(e.target.value)}
						>
							<option value="">Selecione</option>
							{partners.map((item) => (
								<option key={item.id} value={item.id}>
									{item.name}
								</option>
							))}
						</select>
					</label>
					<Button type="submit" disabled={create.isPending || update.isPending}>
						{editingId ? "Salvar parceiro" : "Adicionar parceiro"}
					</Button>
				</form>
				{error && (
					<p role="alert" className="text-destructive">
						{error}
					</p>
				)}
				<ul className="grid gap-sm">
					{links
						.filter((item) => item.invoiceForeignId === invoiceId)
						.map((item) => (
							<li
								key={item.id}
								className="flex items-center justify-between border-b py-sm"
							>
								<span>{item.partner.name}</span>
								<Button
									type="button"
									variant="outline"
									onClick={() => {
										setEditingId(item.id);
										setPartnerId(item.partner.id);
									}}
								>
									Alterar
								</Button>
							</li>
						))}
				</ul>
			</CardContent>
		</Card>
	);
}
