import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateSeller, useUpdateSeller } from "../seller-hook";
import { sellerCreateSchema, sellerUpdateSchema } from "../seller-schema";
import type { Seller, SellerCreateForm, SellerUpdateForm } from "../seller-type";

export function SellerForm({ item }: { item?: Seller }) {
  const navigate = useNavigate();
  const create = useCreateSeller(); const update = useUpdateSeller();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    name: item.name,
    document: item.document,
    email: item.email ?? null,
    telephone: item.telephone ?? null,
    isEnable: item.isEnable,
  }) : ({
    name: "",
    document: "",
    email: null,
    telephone: null,
    isEnable: false,
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? sellerUpdateSchema : sellerCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as SellerUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as SellerCreateForm);
      await navigate({ to: "/vendedor" });
    } catch { setError("Não foi possível salvar vendedor."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} vendedor</h2>
    <label htmlFor="seller-name" className="grid gap-1">Nome<Input id="seller-name" type="text" required value={String(values.name ?? "")} onChange={e => setValues(current => ({ ...current, name: e.target.value }))} /></label>
<label htmlFor="seller-document" className="grid gap-1">Documento<Input id="seller-document" type="text" required value={String(values.document ?? "")} onChange={e => setValues(current => ({ ...current, document: e.target.value }))} /></label>
<label htmlFor="seller-email" className="grid gap-1">E-mail<Input id="seller-email" type="email"  value={String(values.email ?? "")} onChange={e => setValues(current => ({ ...current, email: e.target.value || null }))} /></label>
<label htmlFor="seller-telephone" className="grid gap-1">Telefone<Input id="seller-telephone" type="text"  value={String(values.telephone ?? "")} onChange={e => setValues(current => ({ ...current, telephone: e.target.value || null }))} /></label>
{item && <label className="flex items-center gap-sm"><input type="checkbox" checked={Boolean(values.isEnable)} onChange={e => setValues(current => ({ ...current, isEnable: e.target.checked }))} />Ativo</label>}
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
