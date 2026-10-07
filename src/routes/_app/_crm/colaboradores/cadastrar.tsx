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
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_crm/colaboradores/cadastrar")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm mb-5">
          <div>
            <h1 className="text-xl-display">Cadastrar colaborador</h1>
            <p className="text-sm-body text-muted-foreground/60">
              novo colaborador
            </p>
          </div>
        </header>
        <Card className="rounded m-0">
          <CardContent>
            <form>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>Informações do colaborador</FieldLegend>
                  <FieldGroup>
                    <div className="flex items-center gap-1.5">
                      <Field className="basis-1/2">
                        <FieldLabel>Nome</FieldLabel>
                        <Input
                          type="text"
                          placeholder="João Marcos de Oliveira Lima"
                          className="rounded"
                        />
                      </Field>
                      <Field className="basis-1/2">
                        <FieldLabel>Nome fantasia</FieldLabel>
                        <Input
                          type="text"
                          placeholder="505.114.888-65"
                          className="rounded"
                        />
                      </Field>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Field className="basis-1/3">
                        <FieldLabel>Documento</FieldLabel>
                        <Input
                          type="text"
                          placeholder="505.114.888-65"
                          className="rounded"
                        />
                      </Field>
                      <Field className="basis-1/3">
                        <FieldLabel>Email</FieldLabel>
                        <Input
                          type="text"
                          placeholder="joao@email.com"
                          className="rounded"
                        />
                      </Field>
                      <Field className="basis-1/3">
                        <FieldLabel>Telefone</FieldLabel>
                        <Input
                          type="text"
                          placeholder="(83) 97878-9595"
                          className="rounded"
                        />
                      </Field>
                    </div>
                    <Field>
                      <FieldLabel>Tipo</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Cliente, Forncedor, Transportador, Vendedor"
                        className="rounded"
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>
                <FieldSeparator className="h-0.5 mt-0.5" />
                <FieldSet>
                  <FieldLegend>Endereço</FieldLegend>
                  <Field className="w-[50%]">
                    <FieldLabel>CEP</FieldLabel>
                    <Input
                      type="text"
                      placeholder="58070-000"
                      className="rounded"
                    />
                  </Field>
                  <div className="flex items-center gap-1">
                    <Field className="basis-3/4">
                      <FieldLabel>Rua</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Rua Vicência tribuna"
                        className="rounded"
                      />
                    </Field>
                    <Field className="basis-1/4">
                      <FieldLabel>Número</FieldLabel>
                      <Input type="text" placeholder="52" className="rounded" />
                    </Field>
                  </div>
                  <div className="flex items-center gap-1">
                    <Field className="basis-1/3">
                      <FieldLabel>Bairro</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Varjão"
                        className="rounded"
                      />
                    </Field>
                    <Field className="basis-1/3">
                      <FieldLabel>Cidade</FieldLabel>
                      <Input
                        type="text"
                        placeholder="João Pessoa"
                        className="rounded"
                      />
                    </Field>
                    <Field className="basis-1/3">
                      <FieldLabel>Estado</FieldLabel>
                      <Input type="text" placeholder="PB" className="rounded" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>Complemento</FieldLabel>
                    <Input
                      type="text"
                      placeholder="Bloca A"
                      className="rounded"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Referência</FieldLabel>
                    <Input
                      type="text"
                      placeholder="Em frente a farmácia"
                      className="rounded"
                    />
                  </Field>
                </FieldSet>
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded">Cadastrar</Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
