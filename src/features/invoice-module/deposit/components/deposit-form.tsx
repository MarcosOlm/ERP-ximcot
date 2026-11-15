import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateDeposit, useUpdateDeposit } from "../deposit-hook";
import { depositCreateSchema, depositUpdateSchema } from "../deposit-schema";
import type { Deposit, DepositCreateForm, DepositUpdateForm } from "../deposit-type";

export function DepositForm({ item }: { item?: Deposit }) {
  const navigate = useNavigate();
  const create = useCreateDeposit(); const update = useUpdateDeposit();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    name: item.name,
  }) : ({
    name: "",
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? depositUpdateSchema : depositCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as DepositUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as DepositCreateForm);
      await navigate({ to: "/depositos" });
    } catch { setError("Não foi possível salvar depósito."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} depósito</h2>
    <label htmlFor="deposit-name" className="grid gap-1">Nome<Input id="deposit-name" type="text" required value={String(values.name ?? "")} onChange={e => setValues(current => ({ ...current, name: e.target.value }))} /></label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
