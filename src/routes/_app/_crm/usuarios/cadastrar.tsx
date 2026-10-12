import { createFileRoute } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Card, CardContent, CardFooter } from "#/components/ui/card";
import {
	Field,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";

export const Route = createFileRoute("/_app/_crm/usuarios/cadastrar")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
			<div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
				<header className="mb-lg flex items-start gap-sm">
					<section>
						<h1 className="text-xl-display">Cadastrar usuário</h1>
						<p className="text-sm-body text-muted-foreground/60">
							Novo usuário
						</p>
					</section>
				</header>

				<Card className="m-0 rounded">
					<form onSubmit={(event) => event.preventDefault()}>
						<CardContent>
							<FieldGroup>
								<FieldSet>
									<FieldLegend>Informações do usuário</FieldLegend>
									<FieldGroup>
										<Field>
											<FieldLabel htmlFor="username">
												Nome de usuário
											</FieldLabel>
											<Input
												autoComplete="username"
												className="rounded"
												id="username"
												name="username"
												placeholder="joao.silva"
												required
												type="text"
											/>
										</Field>
										<div className="grid gap-md md:grid-cols-2">
											<Field>
												<FieldLabel htmlFor="document">Documento</FieldLabel>
												<Input
													className="rounded"
													id="document"
													name="document"
													placeholder="505.114.888-65"
													required
													type="text"
												/>
											</Field>
											<Field>
												<FieldLabel htmlFor="telephone">Telefone</FieldLabel>
												<Input
													autoComplete="tel"
													className="rounded"
													id="telephone"
													name="telephone"
													placeholder="(83) 98765-4321"
													required
													type="tel"
												/>
											</Field>
										</div>
										<Field>
											<FieldLabel htmlFor="email">E-mail</FieldLabel>
											<Input
												autoComplete="email"
												className="rounded"
												id="email"
												name="email"
												placeholder="joao@empresa.com.br"
												required
												type="email"
											/>
										</Field>
										<Field>
											<FieldLabel htmlFor="password">Senha</FieldLabel>
											<Input
												autoComplete="new-password"
												className="rounded"
												id="password"
												name="password"
												placeholder="Digite uma senha segura"
												required
												type="password"
											/>
										</Field>
									</FieldGroup>
								</FieldSet>
							</FieldGroup>
						</CardContent>
						<CardFooter>
							<Button className="w-full rounded" type="submit">
								Cadastrar
							</Button>
						</CardFooter>
					</form>
				</Card>
			</div>
		</main>
	);
}
