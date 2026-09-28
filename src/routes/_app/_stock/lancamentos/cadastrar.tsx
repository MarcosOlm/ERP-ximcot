import { Card, CardContent } from "#/components/ui/card";
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_stock/lancamentos/cadastrar")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="mb-lg flex items-start gap-sm">
          <section>
            <h1 className="text-xl-display">Cadastrar lançamento</h1>
            <p className="text-sm-body text-muted-foreground/60">
              Novo lançamento
            </p>
          </section>
        </header>

        <form onSubmit={(event) => event.preventDefault()}>
          <Tabs defaultValue={"invoice"}>
            <TabsList variant={"line"}>
              <TabsTrigger value="invoice">Dados gerais</TabsTrigger>
              <TabsTrigger value="invoice-items">
                Intens do lançamento
              </TabsTrigger>
              <TabsTrigger value="debit-payment">Financeiro</TabsTrigger>
            </TabsList>
            <TabsContent value="invoice">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Informações do lançamento</FieldLegend>
                      <FieldGroup>
                        <div className="flex items-center gap-1">
                          <Field className="basis-1/4">
                            <FieldLabel>Documento</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-3/4">
                            <FieldLabel>Operação</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                        <div className="flex items-center gap-1">
                          <Field>
                            <FieldLabel>Data de emissão</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Data de movimento</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Data de inclusão</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Tipo de movimento</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                      </FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="invoice-items">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Itens do lançamento</FieldLegend>
                      <FieldGroup></FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="debit-payment">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Informações do pagamento</FieldLegend>
                      <FieldGroup></FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </form>
      </div>
    </main>
  );
}
