import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { CreateDebitDataTable } from "#/features/debit/components/create-debit-data-table";
import { CreateInvoicesDataTable } from "#/features/invoice/components/create-invoice-data-table";
import { PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { useHotkeys } from "@tanstack/react-hotkeys";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/_app/_stock/lancamentos/cadastrar")({
  component: RouteComponent,
});

function RouteComponent() {
  const [activeTab, setActiveTab] = useState("invoice");

  useHotkeys(
    [
      {
        hotkey: "Alt+1",
        callback: () => setActiveTab("invoice"),
      },
      {
        hotkey: "Alt+2",
        callback: () => setActiveTab("invoice-items"),
      },
      {
        hotkey: "Alt+3",
        callback: () => setActiveTab("debit-payment"),
      },
    ],
    { ignoreInputs: false },
  );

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
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList variant={"line"} className="w-full">
              <div className="w-fit">
                <TabsTrigger value="invoice">Dados gerais</TabsTrigger>
                <TabsTrigger value="invoice-items">
                  Intens do lançamento
                </TabsTrigger>
                <TabsTrigger value="debit-payment">Financeiro</TabsTrigger>
              </div>
              <Button className="w-64 ml-auto rounded">
                Cadastrar
              </Button>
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
                          <Field className="basis-1/8">
                            <FieldLabel>Data de emissão</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-1/8">
                            <FieldLabel>Data de movimento</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-6/8">
                            <FieldLabel>Cliente/Fornecedor</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                      </FieldGroup>
                      <FieldSeparator />
                      <FieldGroup>
                        <FieldSet>
                          <FieldLegend>Informações do frete</FieldLegend>
                          <FieldGroup>
                            <div className="flex items-center gap-1">
                              <Field className="basis-1/4">
                                <FieldLabel>Tipo do frete</FieldLabel>
                                <Input
                                  type="text"
                                  placeholder="128652"
                                  className="rounded"
                                />
                              </Field>
                              <Field className="basis-3/4">
                                <FieldLabel>Transportadora</FieldLabel>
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
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLegend>Totais</FieldLegend>
                      <FieldGroup>
                        <div className="flex items-center gap-1">
                          <Field>
                            <FieldLabel>Total de produtos</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                            className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Total de desconto</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                            className="rounded"
                            />
                          </Field>
                        </div>
                        <div className="flex items-center gap-1">
                          <Field>
                            <FieldLabel>Total de ICMS</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                            className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Total de IPI</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                            className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Total de ICMS</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                            className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Total da nota</FieldLabel>
                            <Input
                            type="text"
                            placeholder="128652"
                              className="rounded"
                              readOnly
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
                      <FieldGroup>
                        <div className="flex items-center gap-1">
                          <Field>
                            <FieldLabel>Produto</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Quantidade</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Preço de compra</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                        <div className="flex items-center gap-1">
                          <Field>
                            <FieldLabel>Aliquota IPI</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Valor IPI</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Aliquota ICMS</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Valor ICMS</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Depósito</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                        <Button className="rounded">
                          Adicionar
                          <PlusCircleIcon />
                        </Button>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLegend>Itens</FieldLegend>
                      <FieldGroup>
                        <CreateInvoicesDataTable />
                      </FieldGroup>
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
                      <FieldGroup>
                        <div className="flex items-center gap-1">
                          <Field className="basis-1/4">
                            <FieldLabel>Quantidade de parcelas</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-3/4">
                            <FieldLabel>Tipo do pagamento</FieldLabel>
                            <Input
                              type="text"
                              placeholder="128652"
                              className="rounded"
                            />
                          </Field>
                        </div>
                          <Button className="rounded">
                            Adiconar
                            <PlusCircleIcon />
                          </Button>
                          
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLegend>Parcelas</FieldLegend>
                      <FieldGroup>
                        <CreateDebitDataTable />
                      </FieldGroup>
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
