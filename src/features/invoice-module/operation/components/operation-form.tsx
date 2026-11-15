import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateOperation, useUpdateOperation } from "../operation-hook";
import { operationCreateSchema, operationUpdateSchema } from "../operation-schema";
import type { Operation, OperationCreateForm, OperationUpdateForm } from "../operation-type";

export function OperationForm({ item }: { item?: Operation }) {
  const navigate = useNavigate();
  const create = useCreateOperation(); const update = useUpdateOperation();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    name: item.name,
    isInput: item.isInput,
  }) : ({
    name: "",
    isInput: false,
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? operationUpdateSchema : operationCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as OperationUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as OperationCreateForm);
      await navigate({ to: "/operacoes" });
    } catch { setError("Não foi possível salvar operação."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} operação</h2>
    <label htmlFor="operation-name" className="grid gap-1">Nome<Input id="operation-name" type="text" required value={String(values.name ?? "")} onChange={e => setValues(current => ({ ...current, name: e.target.value }))} /></label>
<label className="flex items-center gap-sm"><input type="checkbox" checked={Boolean(values.isInput)} onChange={e => setValues(current => ({ ...current, isInput: e.target.checked }))} />Entrada</label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
