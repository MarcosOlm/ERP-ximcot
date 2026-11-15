import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateCompany, useUpdateCompany } from "../company-hook";
import { companyCreateSchema, companyUpdateSchema } from "../company-schema";
import type { Company, CompanyCreateForm, CompanyUpdateForm } from "../company-type";

export function CompanyForm({ item }: { item?: Company }) {
  const navigate = useNavigate();
  const create = useCreateCompany(); const update = useUpdateCompany();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    name: item.name,
    root: item.root,
  }) : ({
    name: "",
    root: "",
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? companyUpdateSchema : companyCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as CompanyUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as CompanyCreateForm);
      await navigate({ to: "/empresas" });
    } catch { setError("Não foi possível salvar empresa."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} empresa</h2>
    <label htmlFor="company-name" className="grid gap-1">Nome<Input id="company-name" type="text" required value={String(values.name ?? "")} onChange={e => setValues(current => ({ ...current, name: e.target.value }))} /></label>
<label htmlFor="company-root" className="grid gap-1">Documento<Input id="company-root" type="text" required value={String(values.root ?? "")} onChange={e => setValues(current => ({ ...current, root: e.target.value }))} /></label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
