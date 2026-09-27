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

export const Route = createFileRoute("/_app/_crm/empresas/cadastrar")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
			<div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
				<header className="mb-lg flex items-start gap-sm">
					<section>
						<h1 className="text-xl-display">Cadastrar empresa</h1>
						<p className="text-sm-body text-muted-foreground/60">
							Nova empresa
						</p>
					</section>
				</header>

				<Card className="m-0 rounded">
					<form onSubmit={(event) => event.preventDefault()}>
						<CardContent>
							<FieldGroup>
								<FieldSet>
									<FieldLegend>Informações da empresa</FieldLegend>
									<FieldGroup>
										<Field>
											<FieldLabel htmlFor="name">Nome</FieldLabel>
											<Input
												className="rounded"
												id="name"
												name="name"
												placeholder="Ximcot Comércio"
												required
												type="text"
											/>
										</Field>
										<Field>
											<FieldLabel htmlFor="root">CNPJ</FieldLabel>
											<Input
												className="rounded"
												id="root"
												inputMode="numeric"
												name="root"
												placeholder="12.345.678/0001-90"
												required
												type="text"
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
