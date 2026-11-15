import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreateProductType, useUpdateProductType } from "../product-type-hook";
import { productTypeCreateSchema, productTypeUpdateSchema } from "../product-type-schema";
import type { ProductType, ProductTypeCreateForm, ProductTypeUpdateForm } from "../product-type-type";

export function ProductTypeForm({ item }: { item?: ProductType }) {
  const navigate = useNavigate();
  const create = useCreateProductType(); const update = useUpdateProductType();
  const [values, setValues] = useState<Record<string, string | number | boolean | null>>(() => item ? ({
    type: item.type,
    isSalable: item.isSalable,
  }) : ({
    type: "",
    isSalable: false,
  }));
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = (item ? productTypeUpdateSchema : productTypeCreateSchema).safeParse(values);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    try {
      if (item) await update.mutateAsync({ input: parsed.data as ProductTypeUpdateForm, identity: { id: item.id } });
      else await create.mutateAsync(parsed.data as ProductTypeCreateForm);
      await navigate({ to: "/tipo-produto" });
    } catch { setError("Não foi possível salvar tipo de produto."); }
  }
  return <Card className="m-0 rounded"><CardContent><form onSubmit={submit} className="grid gap-md sm:grid-cols-2">
    <h2 className="sm:col-span-2 text-lg font-medium">{item ? "Alterar" : "Cadastrar"} tipo de produto</h2>
    <label htmlFor="product-type-type" className="grid gap-1">Tipo<Input id="product-type-type" type="text" required value={String(values.type ?? "")} onChange={e => setValues(current => ({ ...current, type: e.target.value }))} /></label>
<label className="flex items-center gap-sm"><input type="checkbox" checked={Boolean(values.isSalable)} onChange={e => setValues(current => ({ ...current, isSalable: e.target.checked }))} />Permite venda</label>
    {error && <p role="alert" className="text-destructive sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? "Salvando..." : "Salvar"}</Button></div>
  </form></CardContent></Card>;
}
