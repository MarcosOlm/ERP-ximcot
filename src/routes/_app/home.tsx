import {
	ArchiveIcon,
	ReceiptIcon,
	ShoppingCartIcon,
	UsersIcon,
	WalletIcon,
} from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "#/components/ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "#/components/ui/carousel";

export const Route = createFileRoute("/_app/home")({
	component: RouteComponent,
});

const highlights = [
	{
		eyebrow: "Lançamentos",
		title: "Entradas e saídas organizadas.",
		description:
			"Registre os lançamentos de entrada e saída, informe parceiros e produtos e acompanhe as movimentações do estoque por depósito.",
		icon: ReceiptIcon,
		steps: [
			"Defina a operação e o parceiro",
			"Informe os produtos e o depósito",
			"Consulte os itens do lançamento",
		],
	},
	{
		eyebrow: "Pedidos",
		title: "Da negociação ao lançamento.",
		description:
			"Organize os pedidos por cliente e vendedor, ajuste quantidades, preços e descontos e gere o lançamento a partir do pedido.",
		icon: ShoppingCartIcon,
		steps: [
			"Selecione o cliente e o vendedor",
			"Adicione produtos e condições",
			"Gere o lançamento do pedido",
		],
	},
	{
		eyebrow: "Fluxo de caixa",
		title: "Cada movimentação no seu lugar.",
		description:
			"Abra e encerre sessões de caixa, registre entradas e saídas e acompanhe pagamentos e recebimentos para manter a operação financeira organizada.",
		icon: WalletIcon,
		steps: [
			"Abra a sessão de caixa",
			"Registre as movimentações",
			"Confira e encerre a sessão",
		],
	},
] as const;

const modules = [
	{
		title: "CRM",
		description:
			"Centralize os cadastros de colaboradores, vendedores, empresas e filiais para organizar os relacionamentos do negócio.",
		icon: UsersIcon,
	},
	{
		title: "Estoque",
		description:
			"Cadastre produtos, tipos e depósitos. Registre lançamentos e consulte o histórico de entradas e saídas.",
		icon: ArchiveIcon,
	},
	{
		title: "Vendas",
		description:
			"Crie pedidos, vincule clientes e vendedores e acompanhe o atendimento na frente de caixa.",
		icon: ShoppingCartIcon,
	},
	{
		title: "Financeiro",
		description:
			"Organize contas a pagar e a receber, formas de pagamento e parcelas, com controle das movimentações de caixa.",
		icon: WalletIcon,
	},
] as const;

function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto flex w-full flex-col gap-xl px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header>
					<h1 className="text-xl-display">Visão geral</h1>
					<p className="mt-sm text-sm-body text-muted-foreground">
						Conheça os recursos que conectam a sua operação.
					</p>
				</header>
				<section aria-label="Recursos do Multi ERP">
					<Carousel opts={{ align: "start", loop: true }}>
						<CarouselContent className="ml-0">
							{highlights.map((highlight) => (
								<CarouselItem className="pl-0" key={highlight.eyebrow}>
									<article className="grid h-full overflow-hidden rounded border border-border md:grid-cols-2">
										<div className="flex flex-col justify-center p-lg sm:p-xl">
											<p className="text-sm-body font-medium tracking-[0.08em] text-primary uppercase">
												{highlight.eyebrow}
											</p>
											<h2 className="mt-sm text-lg-display">
												{highlight.title}
											</h2>
											<p className="mt-md max-w-[30rem] text-sm-body text-muted-foreground">
												{highlight.description}
											</p>
										</div>
										<div className="flex flex-col justify-center gap-lg bg-primary p-lg text-primary-foreground sm:p-xl">
											<highlight.icon
												className="size-8"
												weight="duotone"
												aria-hidden="true"
											/>
											<ol className="grid gap-md text-sm-body">
												{highlight.steps.map((step, index) => (
													<li key={step} className="flex items-center gap-md">
														<span className="flex size-6 shrink-0 items-center justify-center rounded border border-primary-foreground/30 text-xs">
															{index + 1}
														</span>
														{step}
													</li>
												))}
											</ol>
										</div>
									</article>
								</CarouselItem>
							))}
						</CarouselContent>
						<div className="mt-md flex justify-end gap-sm">
							<CarouselPrevious
								className="static"
								aria-label="Recurso anterior"
							/>
							<CarouselNext className="static" aria-label="Próximo recurso" />
						</div>
					</Carousel>
				</section>
				<section aria-labelledby="modules-title">
					<h2 className="text-md-display" id="modules-title">
						Um sistema para toda a operação
					</h2>
					<div className="mt-md grid gap-md sm:grid-cols-2 xl:grid-cols-4">
						{modules.map((module) => (
							<Card className="rounded shadow-none" key={module.title}>
								<CardContent className="grid gap-md">
									<module.icon
										className="size-6 text-primary"
										weight="duotone"
										aria-hidden="true"
									/>
									<h3 className="text-md-display">{module.title}</h3>
									<p className="text-sm-body text-muted-foreground">
										{module.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
