import { createFileRoute } from "@tanstack/react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "#/components/ui/carousel";
import { SidebarTrigger } from "#/components/ui/sidebar";

export const Route = createFileRoute("/_app/home")({
  component: RouteComponent,
});

const highlights = [
  {
    eyebrow: "Destaques do mês",
    title: "Crescimento que você pode acompanhar.",
    description:
      "Vendas, receita e produtos em destaque reunidos em uma visão clara.",
    metric: "+18,4%",
    metricLabel: "em receita",
    visual: "growth",
  },
  {
    eyebrow: "Operação em foco",
    title: "Sua operação fluindo melhor com IA.",
    description:
      "Acompanhe os processos essenciais e tome decisões com mais agilidade.",
    metric: "96%",
    metricLabel: "dos pedidos no prazo",
    visual: "operation",
  },
  {
    eyebrow: "Visão do negócio",
    title: "Dados que apontam o próximo passo.",
    description:
      "Enxergue o desempenho do negócio e identifique novas oportunidades.",
    metric: "R$ 48,2 mil",
    metricLabel: "em vendas no mês",
    visual: "overview",
  },
] as const;

const overviewCards = [
  { label: "Mais vendido", value: "Café Premium" },
  { label: "Itens vendidos", value: "1.248" },
  { label: "Receita", value: "R$ 48,2 mil" },
];

const salesRanking = [
  { product: "Café Premium", amount: "312" },
  { product: "Kit Escritório", amount: "274" },
  { product: "Copo Térmico", amount: "221" },
  { product: "Mouse Sem Fio", amount: "187" },
];

type HighlightVisual = (typeof highlights)[number]["visual"];

function HeroArtwork({ visual }: { visual: HighlightVisual }) {
  if (visual === "growth") {
    return (
      <div className="absolute inset-0" aria-hidden="true">
        <span className="absolute top-[17%] right-[22%] h-[48%] w-[42%] rotate-12 rounded-xl bg-primary-foreground/20 shadow-xl" />
        <span className="absolute right-[14%] bottom-[16%] size-[32%] rounded-full bg-primary-foreground/35 shadow-xl" />
      </div>
    );
  }

  if (visual === "operation") {
    return (
      <div className="absolute inset-0" aria-hidden="true">
        <span className="absolute top-[18%] right-[17%] h-1/2 w-[44%] -rotate-12 rounded-xl bg-primary-foreground/20 shadow-xl" />
        <span className="absolute right-[31%] bottom-[13%] size-[34%] rounded-full bg-primary-foreground/35 shadow-xl" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <span className="absolute top-[14%] right-[24%] h-[52%] w-[40%] rotate-[18deg] rounded-xl bg-primary-foreground/20 shadow-xl" />
      <span className="absolute right-[12%] bottom-[18%] size-[35%] rounded-full bg-primary-foreground/35 shadow-xl" />
    </div>
  );
}

function RouteComponent() {
  return (
    <main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
      <div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
        <header className="flex items-start gap-sm">
          <SidebarTrigger className="mt-[calc(var(--space-sm)/2)] -ml-sm md:hidden" />
          <div>
            <h1 className="text-xl-display">Visão geral</h1>
            <p className="text-sm-body text-muted-foreground/60">
              Operação em foco.
            </p>
          </div>
        </header>

        <section
          className="mt-[calc(var(--space-xl)*1.5)]"
          aria-label="Destaques da visão geral"
        >
          <Carousel
            className="h-[30rem] w-full max-w-[64rem] sm:h-[28rem] lg:h-[24rem]"
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent className="ml-0 h-full w-full">
              {highlights.map((highlight, index) => (
                <CarouselItem
                  className="h-full w-full basis-full pl-0"
                  key={highlight.eyebrow}
                >
                  <article className="relative h-full w-full overflow-hidden rounded-xl border border-border p-5">
                    <div className="absolute inset-x-0 bottom-0 h-[42%] bg-primary md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-1/2" />
                    <div className="absolute inset-x-0 bottom-0 h-[42%] overflow-hidden md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-1/2">
                      <HeroArtwork visual={highlight.visual} />
                    </div>

                    <div className="relative z-10 flex h-[58%] w-full items-center px-xl md:h-full md:w-1/2 lg:px-[calc(var(--space-xl)*1.5)]">
                      <div className="max-w-[27rem] md:pr-md">
                        <p className="text-sm-body font-medium tracking-[0.08em] text-primary uppercase">
                          {highlight.eyebrow}
                        </p>
                        <h2 className="mt-sm text-md-display tracking-[-0.02em] text-foreground sm:text-lg-display">
                          {highlight.title}
                        </h2>
                        <p className="mt-sm max-w-[24rem] text-sm-body text-muted-foreground sm:mt-md">
                          {highlight.description}
                        </p>
                        <div className="mt-md flex items-baseline gap-sm border-l-2 border-primary pl-md">
                          <p className="text-md-body font-semibold tabular-nums text-foreground">
                            {highlight.metric}
                          </p>
                          <p className="text-sm-body text-muted-foreground">
                            {highlight.metricLabel}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="absolute right-lg bottom-md z-20 text-sm-body font-medium tabular-nums text-primary-foreground/70">
                      0{index + 1} / 0{highlights.length}
                    </p>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>

        <section
          className="mt-[calc(var(--space-xl)*1.5)]"
          aria-labelledby="best-sellers-title"
        >
          <div>
            <h2 className="text-md-display" id="best-sellers-title">
              Produtos mais vendidos
            </h2>
            <p className="mt-sm text-sm-body text-muted-foreground/70">
              Últimos 30 dias
            </p>
          </div>

          <div className="mt-md grid max-w-[48.25rem] gap-md sm:grid-cols-3">
            {overviewCards.map((card) => (
              <article
                className="min-h-[6.875rem] rounded-xl border border-border bg-transparent p-lg"
                key={card.label}
              >
                <p className="text-sm-body text-muted-foreground/75">
                  {card.label}
                </p>
                <p className="mt-sm text-md-body font-semibold tracking-[-0.01em] text-foreground">
                  {card.value}
                </p>
              </article>
            ))}
          </div>

          <article className="mt-md min-h-[12.875rem] rounded-xl border border-border bg-transparent p-lg">
            <h3 className="font-sans text-md-body font-medium tracking-[-0.01em]">
              Ranking de vendas
            </h3>
            <ol className="mt-sm space-y-[calc(var(--space-sm)/2)]">
              {salesRanking.map((item) => (
                <li
                  className="flex items-center gap-sm text-sm text-muted-foreground"
                  key={item.product}
                >
                  <span>{item.product}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.amount}</span>
                </li>
              ))}
            </ol>
          </article>
        </section>
      </div>
    </main>
  );
}
