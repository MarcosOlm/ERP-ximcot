import { Button } from '#/components/ui/button';
import { Input } from '#/components/ui/input';
import { CashierOrderDataTable } from '#/features/cashier-module/components/cashier-order-data-table';
import { FunnelIcon, PlusCircleIcon } from '@phosphor-icons/react/dist/ssr';
import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/_sales/frente-caixa/')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate();
  
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm mb-5">
          <div>
            <h1 className="text-xl-display">Frente de caixa</h1>
            <p className="text-sm-body text-muted-foreground/60">
              Catalógo de pesquisa.
            </p>
          </div>
        </header>

        <section className="flex flex-col gap-3">
          <form className="flex gap-3.5">
            <Input
              type="text"
              placeholder="Pesquise um produto por cód, desc, ref..."
              className="rounded"
            />
            <Button className="rounded">
              <FunnelIcon />
            </Button>
            <Button
              className="rounded"
              onClick={() => {
                navigate({ to: "/frente-caixa/operacoes-caixa" });
              }}
            >
              Operações do caixa
              <PlusCircleIcon />
            </Button>
          </form>
          <CashierOrderDataTable />
        </section>
      </div>
    </main>
  );
}
