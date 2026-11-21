import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Check,
  Mail,
  Phone,
  ReceiptText,
  ShoppingCart,
  UsersRound,
  Wallet,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "MultiERP | Gestão clara para toda a operação" },
      {
        name: "description",
        content:
          "Organize empresas, estoque, vendas e financeiro em um só lugar. Conheça o MultiERP e entre em contato com nossa equipe.",
      },
    ],
  }),
});

const features = [
  {
    icon: Building2,
    title: "Multiempresa",
    description:
      "Acompanhe empresas e filiais com uma visão organizada da operação.",
  },
  {
    icon: Boxes,
    title: "Estoque integrado",
    description: "Controle produtos, depósitos, lançamentos e movimentações.",
  },
  {
    icon: ShoppingCart,
    title: "Vendas e pedidos",
    description: "Conduza negociações e acompanhe pedidos em um fluxo claro.",
  },
  {
    icon: Wallet,
    title: "Financeiro",
    description: "Tenha contas a pagar e a receber à mão para decidir melhor.",
  },
  {
    icon: ReceiptText,
    title: "Frente de caixa",
    description: "Organize operações de caixa e o faturamento de pedidos.",
  },
  {
    icon: UsersRound,
    title: "Equipe e clientes",
    description:
      "Mantenha usuários, colaboradores e vendedores conectados ao trabalho.",
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Organize",
    description: "Cadastre empresas, pessoas, produtos e depósitos.",
  },
  {
    number: "02",
    title: "Opere",
    description: "Acompanhe vendas, estoque e caixa no dia a dia.",
  },
  {
    number: "03",
    title: "Acompanhe",
    description: "Consulte o financeiro e os indicadores em uma visão geral.",
  },
] as const;

function LandingPage() {
  const [emailPrepared, setEmailPrepared] = useState(false);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!name || !email || !phone) return;
    const subject = encodeURIComponent("Contato pelo site — " + name);
    const body = encodeURIComponent(
      "Olá, equipe MultiERP!\n\nGostaria de saber mais sobre o sistema.\n\nNome: " +
        name +
        "\nE-mail: " +
        email +
        "\nTelefone: " +
        phone,
    );
    setEmailPrepared(true);
    window.location.href =
      "mailto:multierp@email.com?subject=" + subject + "&body=" + body;
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-md px-md py-md lg:px-xl">
          <a
            className="inline-flex items-center gap-sm text-md-body font-semibold tracking-tight"
            href="#inicio"
            aria-label="MultiERP, voltar ao início"
          >
            <span
              className="flex size-8 items-center justify-center rounded bg-primary text-primary-foreground"
              aria-hidden="true"
            >
              <span className="size-3 rotate-45 rounded-[2px] border-2 border-current" />
            </span>
            MultiERP
          </a>
          <nav
            className="order-3 w-full sm:order-none sm:w-auto"
            aria-label="Navegação principal"
          >
            <ul className="flex flex-wrap items-center gap-md text-sm-body text-muted-foreground lg:gap-xl">
              <li>
                <a
                  className="transition-colors hover:text-foreground focus-visible:text-foreground"
                  href="#recursos"
                >
                  Recursos
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-foreground focus-visible:text-foreground"
                  href="#como-funciona"
                >
                  Como funciona
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-foreground focus-visible:text-foreground"
                  href="#contato"
                >
                  Contato
                </a>
              </li>
            </ul>
          </nav>
          <Button
            render={<Link to="/login" />}
            variant="outline"
            className="h-9 rounded px-md text-sm-body"
          >
            Entrar <ArrowUpRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </header>

      <main id="inicio">
        <section
          className="mx-auto w-full max-w-[92rem] px-md pt-xl pb-lg lg:px-xl lg:pt-[calc(var(--space-xl)*2)]"
          aria-labelledby="hero-title"
        >
          <div className="relative grid min-h-[31rem] overflow-hidden rounded border border-border bg-card lg:grid-cols-[56%_44%]">
            <div className="relative z-10 flex flex-col items-start justify-center px-lg py-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
              <p className="mb-md text-sm-body font-semibold uppercase tracking-[0.14em] text-primary">
                Gestão para o seu ritmo
              </p>
              <h1
                id="hero-title"
                className="max-w-[12ch] text-xl-display tracking-tight sm:text-[3.75rem] sm:leading-[1.05] lg:text-[4.75rem]"
              >
                Tudo em ordem. Seu negócio em movimento.
              </h1>
              <p className="mt-lg max-w-[31rem] text-md-body text-muted-foreground">
                Empresas, estoque, vendas e financeiro em uma operação mais
                clara, do primeiro cadastro à decisão diária.
              </p>
              <div className="mt-xl flex flex-wrap items-center gap-md">
                <Button
                  render={<a href="#contato" />}
                  className="h-11 rounded px-lg text-sm-body font-semibold"
                >
                  Falar com a equipe{" "}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
                <a
                  href="#recursos"
                  className="inline-flex items-center gap-sm text-sm-body font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline"
                >
                  Explorar recursos{" "}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <div
              className="relative min-h-[19rem] overflow-hidden bg-primary"
              aria-hidden="true"
            >
              <span className="absolute -top-[18%] right-[4%] h-[70%] w-[48%] rotate-12 rounded border border-primary-foreground/25 bg-primary-foreground/15" />
              <span className="absolute top-[18%] left-[6%] h-[61%] w-[58%] -rotate-12 rounded border border-primary-foreground/35 bg-primary-foreground/20" />
              <span className="absolute right-[-10%] bottom-[-22%] aspect-square w-[71%] rounded-full border-[2rem] border-primary-foreground/35" />
              <span className="absolute bottom-[19%] left-[19%] size-[21%] rounded-full bg-primary-foreground/55" />
              <span className="absolute right-[16%] bottom-[17%] h-[18%] w-[39%] rotate-12 rounded bg-primary-foreground/20" />
            </div>
          </div>
        </section>

        <section
          id="recursos"
          className="mx-auto w-full max-w-[92rem] px-md py-[calc(var(--space-xl)*2)] lg:px-xl"
          aria-labelledby="features-title"
        >
          <div className="grid gap-lg border-t border-border pt-xl lg:grid-cols-[1fr_1.3fr] lg:gap-xl">
            <div>
              <p className="text-sm-body font-semibold uppercase tracking-[0.14em] text-primary">
                Recursos
              </p>
              <h2
                id="features-title"
                className="mt-sm max-w-[13ch] text-xl-display"
              >
                O essencial, conectado.
              </h2>
            </div>
            <p className="max-w-[32rem] text-md-body text-muted-foreground lg:ml-auto lg:mt-7">
              Menos caminhos entre uma tarefa e outra. O MultiERP reúne áreas
              importantes da empresa para facilitar a rotina de quem opera e de
              quem decide.
            </p>
          </div>
          <div className="mt-xl grid gap-md md:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex min-h-[13rem] flex-col rounded border border-border bg-card p-lg"
              >
                <Icon
                  aria-hidden="true"
                  className="size-6 text-primary"
                  strokeWidth={1.7}
                />
                <h3 className="mt-auto pt-xl text-md-display">{title}</h3>
                <p className="mt-sm text-sm-body text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="como-funciona"
          className="bg-secondary/70"
          aria-labelledby="workflow-title"
        >
          <div className="mx-auto w-full max-w-[92rem] px-md py-[calc(var(--space-xl)*2)] lg:px-xl">
            <div className="grid gap-md lg:grid-cols-[1fr_1.3fr] lg:gap-xl">
              <div>
                <p className="text-sm-body font-semibold uppercase tracking-[0.14em] text-primary">
                  Da estrutura ao resultado
                </p>
                <h2
                  id="workflow-title"
                  className="mt-sm max-w-[14ch] text-xl-display"
                >
                  Uma rotina com mais contexto.
                </h2>
              </div>
              <p className="max-w-[32rem] text-md-body text-muted-foreground lg:self-end">
                Informações organizadas ajudam sua equipe a agir com agilidade e
                acompanhar o que importa.
              </p>
            </div>
            <ol className="mt-xl grid gap-md md:grid-cols-3">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-foreground/20 pt-md"
                >
                  <span className="text-sm-body font-semibold tabular-nums text-primary">
                    {step.number}
                  </span>
                  <h3 className="mt-lg text-md-display">{step.title}</h3>
                  <p className="mt-sm max-w-[19rem] text-sm-body text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="contato"
          className="mx-auto grid w-full max-w-[92rem] gap-xl px-md py-[calc(var(--space-xl)*2)] lg:grid-cols-2 lg:gap-[calc(var(--space-xl)*2)] lg:px-xl"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="text-sm-body font-semibold uppercase tracking-[0.14em] text-primary">
              Vamos conversar
            </p>
            <h2
              id="contact-title"
              className="mt-sm max-w-[13ch] text-xl-display"
            >
              O próximo passo começa aqui.
            </h2>
            <p className="mt-md max-w-[28rem] text-md-body text-muted-foreground">
              Deixe seus dados para preparar uma mensagem à nossa equipe. Você
              poderá enviá-la pelo seu aplicativo de e-mail.
            </p>
            <ul className="mt-xl space-y-md text-sm-body">
              <li className="flex items-center gap-sm">
                <Check aria-hidden="true" className="size-4 text-primary" />{" "}
                Conte sobre sua operação
              </li>
              <li className="flex items-center gap-sm">
                <Check aria-hidden="true" className="size-4 text-primary" />{" "}
                Tire dúvidas sobre os recursos
              </li>
              <li className="flex items-center gap-sm">
                <Check aria-hidden="true" className="size-4 text-primary" />{" "}
                Encontre o melhor caminho para começar
              </li>
            </ul>
          </div>
          <form
            onSubmit={handleContactSubmit}
            className="rounded border border-border bg-card p-lg sm:p-xl"
          >
            <h3 className="text-md-display">Fale com a equipe</h3>
            <p className="mt-sm text-sm-body text-muted-foreground">
              Preencha os campos para preparar seu e-mail.
            </p>
            <div className="mt-lg grid gap-lg">
              <div className="grid gap-sm">
                <Label
                  htmlFor="contact-name"
                  className="text-sm-body font-medium"
                >
                  Nome
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Seu nome"
                  required
                  maxLength={120}
                  className="h-11 rounded px-md text-sm-body"
                />
              </div>
              <div className="grid gap-sm">
                <Label
                  htmlFor="contact-email"
                  className="text-sm-body font-medium"
                >
                  E-mail
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@empresa.com"
                  required
                  maxLength={254}
                  className="h-11 rounded px-md text-sm-body"
                />
              </div>
              <div className="grid gap-sm">
                <Label
                  htmlFor="contact-phone"
                  className="text-sm-body font-medium"
                >
                  Telefone
                </Label>
                <Input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(00) 00000-0000"
                  required
                  maxLength={30}
                  className="h-11 rounded px-md text-sm-body"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="mt-lg h-11 w-full rounded px-lg text-sm-body font-semibold sm:w-auto"
            >
              Preparar e-mail{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            {emailPrepared && (
              <p
                role="status"
                className="mt-md text-sm-body text-muted-foreground"
              >
                Seu aplicativo de e-mail foi solicitado. Revise e envie a
                mensagem para concluir o contato.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid w-full max-w-[92rem] gap-xl px-md py-xl md:grid-cols-[1fr_auto_auto] lg:px-xl">
          <div>
            <p className="text-md-body font-semibold tracking-tight">
              MultiERP
            </p>
            <p className="mt-sm max-w-[18rem] text-sm-body text-muted-foreground">
              Gestão clara para uma operação em movimento.
            </p>
          </div>
          <nav aria-label="Links do rodapé">
            <p className="text-sm-body font-semibold">Explore</p>
            <ul className="mt-md space-y-sm text-sm-body text-muted-foreground">
              <li>
                <a href="#recursos" className="hover:text-foreground">
                  Recursos
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-foreground">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-foreground">
                  Contato
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="text-sm-body font-semibold">Fale conosco</p>
            <ul className="mt-md space-y-sm text-sm-body text-muted-foreground">
              <li>
                <a
                  className="inline-flex items-center gap-sm hover:text-foreground"
                  href="mailto:multierp@email.com"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  multierp@email.com
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-sm hover:text-foreground"
                  href="tel:988449999"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  988449999
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-sm border-t border-border px-md py-md text-sm-body text-muted-foreground lg:px-xl">
          <span>
            © {new Date().getFullYear()} MultiERP. Todos os direitos reservados.
          </span>
          <a href="#inicio" className="hover:text-foreground">
            Voltar ao início ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
