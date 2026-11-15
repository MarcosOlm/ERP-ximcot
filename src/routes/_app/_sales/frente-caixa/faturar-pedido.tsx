import { useHotkeys } from "@tanstack/react-hotkeys";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
import {
  CreateOrderDataTable,
  type CreateOrderItem,
} from "#/features/order-module/order/components/create-order-data-table";

const order = {
  id: "order-10",
  orderNumber: 10,
  seller: {
    id: "seller-1",
    name: "Marcos Oliveira",
    telephone: "(81) 99999-1234",
  },
  client: {
    id: "client-1",
    name: "Kleber Costa",
    companyName: "Kleber Costa Peças LTDA",
    document: "12.345.678/0001-90",
    email: "kleber@costapecas.com.br",
    telephone: "(81) 98888-4567",
    cepCode: "50030-230",
    street: "Rua do Comércio",
    homeNumber: "145",
    state: "PE",
    city: "Recife",
    neighborhood: "Santo Antônio",
    addressComplementInfo: "Sala 302",
    additionalAddressInfo: "Próximo à Praça da Independência",
  },
  orderItems: [
    {
      orderForeignId: "order-10",
      sellingPrice: 349.9,
      discount: 0,
      quantity: 2,
      product: {
        id: "product-1",
        code: "PROD-001",
        description: "Capacete fechado preto fosco",
      },
    },
    {
      orderForeignId: "order-10",
      sellingPrice: 89.9,
      discount: 9.9,
      quantity: 4,
      product: {
        id: "product-2",
        code: "PROD-002",
        description: "Óleo lubrificante 10W-40 1L",
      },
    },
    {
      orderForeignId: "order-10",
      sellingPrice: 479,
      discount: 0,
      quantity: 1,
      product: {
        id: "product-3",
        code: "PROD-003",
        description: "Pneu traseiro 140/70-17",
      },
    },
  ],
};

const orderItems: CreateOrderItem[] = order.orderItems.map((item) => ({
  id: item.product.id,
  code: item.product.code,
  description: item.product.description,
  salePrice: item.sellingPrice,
  quantity: item.quantity,
  total: item.sellingPrice * item.quantity - item.discount,
}));

const orderTotal = orderItems.reduce((total, item) => total + item.total, 0);

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const Route = createFileRoute("/_app/_sales/frente-caixa/faturar-pedido")({
  component: RouteComponent,
});

function RouteComponent() {
  const [activeTab, setActiveTab] = useState("order");

  useHotkeys(
    [
      {
        hotkey: "Alt+1",
        callback: () => setActiveTab("order"),
      },
      {
        hotkey: "Alt+2",
        callback: () => setActiveTab("order-items"),
      },
      {
        hotkey: "Alt+3",
        callback: () => setActiveTab("payment"),
      },
    ],
    { ignoreInputs: false },
  );

  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="mb-lg flex items-start gap-sm">
          <section>
            <h1 className="text-xl-display">Faturar pedido</h1>
            <p className="text-sm-body text-muted-foreground/60">
              realize o pagamento
            </p>
          </section>
        </header>

        <form onSubmit={(event) => event.preventDefault()}>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList variant={"line"} className="w-full">
              <div className="w-fit">
                <TabsTrigger value="order">Dados gerais</TabsTrigger>
                <TabsTrigger value="order-items">Itens do pedido</TabsTrigger>
                <TabsTrigger value="payment">Pagamento</TabsTrigger>
              </div>
              <Button className="w-64 ml-auto rounded">
                Faturar
              </Button>
            </TabsList>
            <TabsContent value="order">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Informações do pedido</FieldLegend>
                      <FieldGroup>
                        <section className="grid gap-sm md:grid-cols-2">
                          <Field>
                            <FieldLabel>Número do pedido</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.orderNumber}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Vendedor</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.seller.name}
                            />
                          </Field>
                        </section>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLegend>Informações do cliente</FieldLegend>
                      <FieldGroup>
                        <section className="grid gap-sm md:grid-cols-3">
                          <Field>
                            <FieldLabel>Código do cliente</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.id}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Nome</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.name}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Razão social</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.companyName}
                            />
                          </Field>
                        </section>
                        <section className="grid gap-sm md:grid-cols-3">
                          <Field>
                            <FieldLabel>Documento</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.document}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>E-mail</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="email"
                              value={order.client.email ?? "Não informado"}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Telefone</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.telephone ?? "Não informado"}
                            />
                          </Field>
                        </section>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLegend>Endereço do cliente</FieldLegend>
                      <FieldGroup>
                        <section className="grid gap-sm md:grid-cols-4">
                          <Field>
                            <FieldLabel>CEP</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.cepCode}
                            />
                          </Field>
                          <Field className="md:col-span-2">
                            <FieldLabel>Logradouro</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.street}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Número</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.homeNumber}
                            />
                          </Field>
                        </section>
                        <section className="grid gap-sm md:grid-cols-4">
                          <Field>
                            <FieldLabel>Bairro</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.neighborhood}
                            />
                          </Field>
                          <Field className="md:col-span-2">
                            <FieldLabel>Cidade</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.city}
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Estado</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={order.client.state}
                            />
                          </Field>
                        </section>
                        <section className="grid gap-sm md:grid-cols-2">
                          <Field>
                            <FieldLabel>Complemento</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={
                                order.client.addressComplementInfo ??
                                "Não informado"
                              }
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Informações adicionais</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={
                                order.client.additionalAddressInfo ??
                                "Não informado"
                              }
                            />
                          </Field>
                        </section>
                      </FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="order-items">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldSet>
                    <FieldLegend>Produtos do pedido</FieldLegend>
                    <FieldGroup>
                      <CreateOrderDataTable items={orderItems} />
                    </FieldGroup>
                  </FieldSet>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="payment">
              <Card className="m-0 rounded">
                <CardContent>
                  <FieldGroup>
                    <FieldSet>
                      <FieldLegend>Informações do pagamento</FieldLegend>
                      <FieldGroup>
                        <section className="grid gap-sm md:grid-cols-2">
                          <Field>
                            <FieldLabel>Conta bancária</FieldLabel>
                            <Input
                              className="rounded"
                              placeholder="Conta principal"
                              type="text"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Forma de pagamento</FieldLabel>
                            <Input
                              className="rounded"
                              placeholder="PIX, cartão ou boleto"
                              type="text"
                            />
                          </Field>
                        </section>
                        <section className="grid gap-sm md:grid-cols-3">
                          <Field>
                            <FieldLabel>Data do pagamento</FieldLabel>
                            <Input
                              className="rounded"
                              defaultValue="2026-10-12"
                              type="date"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Quantidade de parcelas</FieldLabel>
                            <Input
                              className="rounded"
                              defaultValue="1"
                              min="1"
                              type="number"
                            />
                          </Field>
                          <Field>
                            <FieldLabel>Valor total</FieldLabel>
                            <Input
                              className="rounded"
                              readOnly
                              type="text"
                              value={currencyFormatter.format(orderTotal)}
                            />
                          </Field>
                        </section>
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
