import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "#/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import {
	sessionOptions,
	useSelectBranch,
} from "#/features/auth-module/auth-hook";
import { employmentBranches } from "#/features/auth-module/auth-mapper";
import { selectBranchRequestSchema } from "#/features/auth-module/auth-schema";
import type { SelectBranchRequestInputDto } from "#/features/auth-module/auth-type";
import { cn } from "#/lib/utils";
import { companyTokenStore } from "#/stores/company-token.store";

export const Route = createFileRoute("/_auth/escolher-empresa")({
	ssr: false,
	component: RouteComponent,
	head: () => ({
		meta: [{ title: "Escolher filial | MultiERP" }],
	}),
});

function RouteComponent() {
	const navigate = useNavigate();
	const branchesQuery = useQuery({
		...sessionOptions(),
		select: employmentBranches,
	});
	const selectBranch = useSelectBranch();
	const setCompanyToken = companyTokenStore((state) => state.setToken);
	const {
		register,
		handleSubmit,
		watch,
		setError,
		formState: { errors },
	} = useForm<SelectBranchRequestInputDto>({
		resolver: zodResolver(selectBranchRequestSchema),
		defaultValues: {
			branchId: "",
		},
	});
	const branchId = watch("branchId");

	function selectBranchSubmit(data: SelectBranchRequestInputDto) {
		selectBranch.mutate(data, {
			onSuccess: ({ token }) => {
				setCompanyToken(token);
				navigate({ to: "/home" });
			},
			onError: () => {
				setError("root", {
					message: "Não foi possível acessar a filial selecionada.",
				});
			},
		});
	}

	return (
		<div className="grid min-h-svh bg-sidebar lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
			<aside className="relative isolate min-h-[15rem] overflow-hidden bg-sidebar text-sidebar-foreground lg:min-h-svh">
				<div className="absolute inset-0" aria-hidden="true">
					<span className="absolute top-[20%] left-[12%] h-[34%] w-[53%] -rotate-12 rounded border border-primary-foreground/20 bg-primary/80" />
					<span className="absolute top-[8%] right-[-9%] h-[47%] w-[45%] rotate-12 rounded border border-primary-foreground/15 bg-primary/35" />
					<span className="absolute right-[-17%] bottom-[-22%] aspect-square w-[72%] rounded-full border-[clamp(2rem,5vw,4rem)] border-primary/75" />
					<span className="absolute bottom-[18%] left-[16%] aspect-square w-[19%] rounded-full bg-primary" />
				</div>

				<header className="absolute top-lg left-lg z-10 sm:top-xl sm:left-xl lg:top-[calc(var(--space-xl)*1.5)] lg:left-[calc(var(--space-xl)*1.5)]">
					<p className="font-display text-lg-display tracking-[-0.03em]">
						MultiERP
					</p>
				</header>
			</aside>

			<main className="relative z-10 flex min-h-[34rem] items-center justify-center bg-background px-lg py-[calc(var(--space-xl)*2)] shadow-[0_0_45px_rgba(0,0,0,0.12)] sm:px-xl lg:min-h-svh lg:px-xl">
				<section className="w-full" aria-labelledby="branch-title">
					<header>
						<p className="text-sm-body font-semibold tracking-[0.14em] text-primary uppercase">
							Área de acesso
						</p>
						<h1
							className="mt-sm text-lg-display tracking-[-0.02em]"
							id="branch-title"
						>
							Escolha uma filial
						</h1>
						<p className="mt-sm text-sm-body text-muted-foreground">
							Selecione a filial que deseja acessar.
						</p>
					</header>

					{branchesQuery.isPending && (
						<p className="mt-xl text-sm-body text-muted-foreground">
							Carregando filiais...
						</p>
					)}

					{branchesQuery.isError && (
						<div className="mt-xl grid gap-md">
							<FieldError>Não foi possível carregar as filiais.</FieldError>
							<Button
								className="w-fit rounded"
								onClick={() => branchesQuery.refetch()}
								type="button"
								variant="outline"
							>
								Tentar novamente
							</Button>
						</div>
					)}

					{branchesQuery.data && (
						<form
							className="mt-xl grid gap-md"
							onSubmit={handleSubmit(selectBranchSubmit)}
						>
							<FieldSet>
								<FieldLegend>Filial</FieldLegend>
								<FieldDescription>
									Escolha a filial para acessar o sistema.
								</FieldDescription>
								<FieldGroup>
									{branchesQuery.data.length > 0 ? (
										<ul
											className="grid gap-sm"
											aria-label="Filiais disponíveis"
										>
											{branchesQuery.data.map((branch) => (
												<li key={branch.id}>
													<Field orientation="horizontal">
														<FieldLabel
															className={cn(
																"group flex min-h-[4.75rem] cursor-pointer items-center gap-md rounded border border-border bg-card p-md outline-none transition-colors hover:border-primary/50 hover:bg-accent/45 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
																branchId === branch.id &&
																	"border-primary bg-accent/45",
															)}
														>
															<input
																className="sr-only"
																type="radio"
																value={branch.id}
																{...register("branchId")}
															/>
															<span className="flex size-xl shrink-0 items-center justify-center rounded bg-secondary text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
																<Building2
																	aria-hidden="true"
																	className="size-md"
																	strokeWidth={1.8}
																/>
															</span>
															<span className="min-w-0 flex-1">
																<span className="block truncate text-sm-body font-medium text-foreground">
																	{branch.name}
																</span>
																<span className="mt-0.5 block truncate text-xs text-muted-foreground">
																	Filial autorizada
																</span>
															</span>
															<ArrowRight
																aria-hidden="true"
																className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
															/>
														</FieldLabel>
													</Field>
												</li>
											))}
										</ul>
									) : (
										<p className="text-sm-body text-muted-foreground">
											Nenhuma filial disponível.
										</p>
									)}

									{errors.branchId && (
										<FieldError>{errors.branchId.message}</FieldError>
									)}
									{errors.root && (
										<FieldError>{errors.root.message}</FieldError>
									)}

									{branchesQuery.data.length > 0 && (
										<Button
											className="h-12 w-full rounded px-lg text-sm-body font-semibold"
											disabled={selectBranch.isPending}
											type="submit"
										>
											{selectBranch.isPending ? "Acessando..." : "Continuar"}
											<ArrowRight aria-hidden="true" className="size-4" />
										</Button>
									)}
								</FieldGroup>
							</FieldSet>
						</form>
					)}
				</section>
			</main>

			<aside
				className="relative isolate min-h-[10rem] overflow-hidden bg-sidebar lg:min-h-svh"
				aria-hidden="true"
			>
				<span className="absolute top-[12%] left-[-11%] h-[45%] w-[47%] -rotate-12 rounded border border-primary-foreground/15 bg-primary/35" />
				<span className="absolute top-[23%] right-[10%] h-[34%] w-[53%] rotate-12 rounded border border-primary-foreground/20 bg-primary/80" />
				<span className="absolute bottom-[-22%] left-[-18%] aspect-square w-[72%] rounded-full border-[clamp(2rem,5vw,4rem)] border-primary/75" />
				<span className="absolute right-[17%] bottom-[18%] aspect-square w-[19%] rounded-full bg-primary" />
			</aside>
		</div>
	);
}
