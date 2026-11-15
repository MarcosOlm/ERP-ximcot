import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateBranch, useUpdateBranch } from "../branch-hook";
import { branchCreateSchema, branchUpdateSchema } from "../branch-schema";
import type { Branch, BranchCreateForm, BranchUpdateForm } from "../branch-type";

export function BranchForm({ item, companies = [] }: { item?: Branch; companies?: { id: string; name: string }[] }) {
  const navigate = useNavigate();
  const create = useCreateBranch(); const update = useUpdateBranch();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    name: item.name,
    branchOrder: item.branchOrder,
    companyForeignId: item.companyForeignId,
  }) : ({
    name: "",
    branchOrder: "",
    companyForeignId: "",
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? branchUpdateSchema : branchCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as BranchUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as BranchCreateForm);
      await navigate({ to: "/filiais" });
    } catch { setError("Não foi possível salvar filial."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} filial</h2>
    <label htmlFor="branch-name" className="grid gap-1">Nome<Input id="branch-name" type="text" required value={String(values.name ?? "")} onChange={e => setValues(current => ({ ...current, name: e.target.value }))} /></label>
<label htmlFor="branch-branchOrder" className="grid gap-1">Ordem<Input id="branch-branchOrder" type="text" required value={String(values.branchOrder ?? "")} onChange={e => setValues(current => ({ ...current, branchOrder: e.target.value }))} /></label>
<label className="grid gap-1">Empresa<select required className="h-9 rounded border border-input bg-background px-3" value={String(values.companyForeignId ?? "")} onChange={e => setValues(current => ({ ...current, companyForeignId: e.target.value }))}><option value="">Selecione</option>{companies.map(company => <option key={company.id} value={company.id}>{company.name}</option>)}</select></label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
