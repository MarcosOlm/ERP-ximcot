import { Button } from "#/components/ui/button";
import { Card, CardContent, CardFooter } from "#/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { QuestionIcon } from "@phosphor-icons/react/dist/ssr";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_stock/produtos/cadastrar")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm mb-5">
          <div>
            <h1 className="text-xl-display">Cadastrar produto</h1>
            <p className="text-sm-body text-muted-foreground/60">
              novo produto
            </p>
          </div>
        </header>

        <Tabs>
          <TabsList variant={"line"} className="w-full">
            <div>
              <TabsTrigger value="product">Informações gerais</TabsTrigger>
              <TabsTrigger value="tax">Configuração Tributária</TabsTrigger>
            </div>
            <Button className="w-64 ml-auto rounded">
              Cadastrar
            </Button>
          </TabsList>

          <TabsContent value="product">
            <Card className="rounded m-0">
              <CardContent>
                <form>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Informações do produto</FieldLegend>
                      <FieldGroup>
                        <div className="flex items-center gap-1.5">
                          <Field className="basis-1/4">
                            <FieldLabel>Codigo</FieldLabel>
                            <Input
                              type="text"
                              placeholder="1010"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-3/4">
                            <FieldLabel>Descrição</FieldLabel>
                            <Input
                              type="text"
                              placeholder="MICROFONE DINANMICO"
                              className="rounded"
                            />
                          </Field>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Field className="basis-1/3">
                            <FieldLabel>Referência do fabricante</FieldLabel>
                            <Input
                              type="text"
                              placeholder="ABC-2020"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-1/3">
                            <FieldLabel>Marca</FieldLabel>
                            <Input
                              type="text"
                              placeholder="JBL"
                              className="rounded"
                            />
                          </Field>
                          <Field className="basis-1/3">
                            <FieldLabel>Fabricante</FieldLabel>
                            <Input
                              type="text"
                              placeholder="MUSICAL LTDA"
                              className="rounded"
                            />
                          </Field>
                        </div>
                        <Field className="w-[70%]">
                          <FieldLabel>Preço venda</FieldLabel>
                          <span className="flex items-center gap-2">
                            <Input
                              type="text"
                              placeholder="R$ 1109,99"
                              className="rounded"
                            />
                            <FieldDescription>
                              <Button variant={"link"}>
                                <QuestionIcon />
                                Sabia a margem de lucro a partir do custo
                              </Button>
                            </FieldDescription>
                          </span>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator className="h-0.5 mt-0.5" />
                    <FieldSet>
                      <FieldLegend>Impostos</FieldLegend>
                      <Field>
                        <FieldLabel>Tipo de produto</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Mercadoria para revenda"
                          className="rounded"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Origem do produto</FieldLabel>
                        <Input
                          type="text"
                          placeholder="0 - nacional"
                          className="rounded"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Configuração tributária</FieldLabel>
                        <Input
                          type="text"
                          placeholder="00 - tributado integralmente"
                          className="rounded"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>NCM</FieldLabel>
                        <Input
                          type="text"
                          placeholder="92059000"
                          className="rounded"
                        />
                      </Field>
                      <div className="flex items-center gap-1">
                        <Field className="basis-1/2">
                          <FieldLabel>Aliquota ICMS</FieldLabel>
                          <Input
                            type="text"
                            placeholder="20%"
                            className="rounded"
                          />
                        </Field>
                        <Field className="basis-1/2">
                          <FieldLabel>Aliquota IPI</FieldLabel>
                          <Input
                            type="text"
                            placeholder="9,75%"
                            className="rounded"
                          />
                        </Field>
                      </div>
                    </FieldSet>
                  </FieldGroup>
                </form>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded">Cadastrar</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
