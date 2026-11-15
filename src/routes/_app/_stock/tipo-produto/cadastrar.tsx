import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { Button } from "#/components/ui/button";
import { Card, CardContent, CardFooter } from "#/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { useCreateProductType } from "#/features/product-module/product-type/product-type-hook";
import { productTypeCreateSchema as createProductTypeRequestSchema } from "#/features/product-module/product-type/product-type-schema";
import type { ProductTypeCreateForm as CreateProductTypeRequestInputDto } from "#/features/product-module/product-type/product-type-type";

export const Route = createFileRoute("/_app/_stock/tipo-produto/cadastrar")({
	component: RouteComponent,
});

function RouteComponent() {
	const navigate = useNavigate();
	const createProductType = useCreateProductType();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<CreateProductTypeRequestInputDto>({
		resolver: zodResolver(createProductTypeRequestSchema),
		defaultValues: {
			type: "",
			isSalable: true,
		},
	});

	function createProductTypeSubmit(data: CreateProductTypeRequestInputDto) {
		createProductType.mutate(data, {
			onSuccess: () => {
				void navigate({ to: "/tipo-produto" });
			},
			onError: () => {
				setError("root", {
					message: "Não foi possível cadastrar o tipo de produto.",
				});
			},
		});
	}

	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
			<div className="mx-auto w-full px-lg pt-xl pb-0 sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
				<header className="mb-lg flex items-start gap-sm">
					<section>
						<h1 className="text-xl-display">Cadastrar tipo de produto</h1>
						<p className="text-sm-body text-muted-foreground/60">
							Novo tipo de produto
						</p>
					</section>
				</header>

				<Card className="m-0 rounded">
					<form noValidate onSubmit={handleSubmit(createProductTypeSubmit)}>
						<CardContent>
							<FieldGroup>
								<FieldSet>
									<FieldLegend>Informações do tipo de produto</FieldLegend>
									<FieldGroup>
										<Field>
											<FieldLabel htmlFor="type">Tipo</FieldLabel>
											<Input
												className="rounded"
												id="type"
												placeholder="Mercadoria para revenda"
												type="text"
												aria-invalid={!!errors.type}
												{...register("type")}
											/>
											{errors.type && (
												<FieldError>{errors.type.message}</FieldError>
											)}
										</Field>
										<Field orientation="horizontal">
											<Input
												className="size-4 shrink-0 accent-primary"
												id="isSalable"
												type="checkbox"
												{...register("isSalable")}
											/>
											<section>
												<FieldLabel htmlFor="isSalable">
													Permite venda
												</FieldLabel>
												<FieldDescription>
													Indica se produtos deste tipo podem ser vendidos.
												</FieldDescription>
											</section>
										</Field>
									</FieldGroup>
								</FieldSet>
								{errors.root && <FieldError>{errors.root.message}</FieldError>}
							</FieldGroup>
						</CardContent>
						<CardFooter>
							<Button
								className="w-full rounded"
								disabled={createProductType.isPending}
								type="submit"
							>
								{createProductType.isPending ? "Cadastrando..." : "Cadastrar"}
							</Button>
						</CardFooter>
					</form>
				</Card>
			</div>
		</main>
	);
}
