import { Button } from "#/components/ui/button";
import { Card, CardContent, CardFooter } from "#/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { CreateOrderDataTable } from "#/features/order-module/order/components/create-order-data-table";
import { PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_sales/orcamentos/cadastrar")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm mb-5">
          <div>
            <h1 className="text-xl-display">Cadastrar Orçamento</h1>
            <p className="text-sm-body text-muted-foreground/60">
              Catalógo de pesquisa.
            </p>
          </div>
        </header>

        <Card className="m-0 rounded">
          <form onSubmit={(event) => event.preventDefault()}>
            <CardContent>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>Dados gerais</FieldLegend>
                  <div className="flex items-center gap-1.5">
                    <Field className="basis-1/2">
                      <FieldLabel>Vendedor</FieldLabel>
                      <Input
                        className="rounded"
                        placeholder="Marcos"
                        type="text"
                      />
                    </Field>
                    <Field className="basis-1/2">
                      <FieldLabel>Cliente</FieldLabel>
                      <Input
                        className="rounded"
                        placeholder="Kleber Costa"
                        type="text"
                      />
                    </Field>
                  </div>
                </FieldSet>
                <FieldSeparator />
                <FieldSet>
                  <FieldLegend>Produtos</FieldLegend>
                  <FieldGroup>
                    <div className="flex items-center gap-1.5">
                      <Field className="basis-3/6">
                        <FieldLabel>Código</FieldLabel>
                        <Input
                          className="rounded"
                          placeholder="1010"
                          type="text"
                        />
                      </Field>
                      <Field className="basis-1/6">
                        <FieldLabel>Preço de Venda</FieldLabel>
                        <Input
                          className="rounded"
                          placeholder="1500"
                          type="text"
                        />
                      </Field>
                      <Field className="basis-1/6">
                        <FieldLabel>Quantidade</FieldLabel>
                        <Input
                          className="rounded"
                          placeholder="4"
                          type="text"
                        />
                      </Field>
                      <Field className="basis-1/6">
                        <FieldLabel>Total</FieldLabel>
                        <Input
                          className="rounded"
                          placeholder="6000"
                          type="text"
                          readOnly
                        />
                      </Field>
                    <Button className="mt-auto rounded" type="button">
                      Adicionar
                      <PlusCircleIcon />
                    </Button>
                    </div>
                  </FieldGroup>
                </FieldSet>
                <FieldSeparator />
                <FieldSet>
                  <FieldLegend>Itens</FieldLegend>
                  <FieldGroup>
                    <CreateOrderDataTable />
                  </FieldGroup>
                </FieldSet>
              </FieldGroup>
            </CardContent>
            <CardFooter>
              <Button className="w-full rounded" type="submit">
                Cadastrar
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </main>
  );
}
