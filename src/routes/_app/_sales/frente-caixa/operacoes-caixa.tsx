import { Card, CardContent } from "#/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_app/_sales/frente-caixa/operacoes-caixa",
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm mb-5">
          <div>
            <h1 className="text-xl-display">Operações do caixa</h1>
            <p className="text-sm-body text-muted-foreground/60">Mais açoes</p>
          </div>
        </header>

        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-5">
            <Card></Card>
            <Card></Card>
          </div>
          <Card className="rounded">
            <CardContent>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>Movimentação do caixa</FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Tipo de movimentação</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Sangria"
                        className="rounded"
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </FieldGroup>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
