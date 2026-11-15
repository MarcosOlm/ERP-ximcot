import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateBankAccount, useUpdateBankAccount } from "../bank-account-hook";
import { bankAccountCreateSchema, bankAccountUpdateSchema } from "../bank-account-schema";
import type { BankAccount, BankAccountCreateForm, BankAccountUpdateForm } from "../bank-account-type";

export function BankAccountForm({ item }: { item?: BankAccount }) {
  const navigate = useNavigate();
  const create = useCreateBankAccount(); const update = useUpdateBankAccount();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    bank: item.bank,
  }) : ({
    bank: "",
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? bankAccountUpdateSchema : bankAccountCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as BankAccountUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as BankAccountCreateForm);
      await navigate({ to: "/conta-bancaria" });
    } catch { setError("Não foi possível salvar conta bancária."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} conta bancária</h2>
    <label htmlFor="bank-account-bank" className="grid gap-1">Banco<Input id="bank-account-bank" type="text" required value={String(values.bank ?? "")} onChange={e => setValues(current => ({ ...current, bank: e.target.value }))} /></label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
