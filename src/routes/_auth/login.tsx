import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { useSignIn } from "#/features/auth-module/auth-hook";
import type { SignInRequestInputDto } from "#/features/auth-module/auth-type";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInRequestSchema } from "#/features/auth-module/auth-schema";
import { useNavigate } from "@tanstack/react-router";
import { Field, FieldError, FieldLabel } from "#/components/ui/field";

export const Route = createFileRoute("/_auth/login")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Entrar | MultiERP" }],
  }),
});

function RouteComponent() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignInRequestInputDto>({
    resolver: zodResolver(signInRequestSchema),
  });

  const signIn = useSignIn();
  function signInSubmit(data: SignInRequestInputDto) {
    signIn.mutate(data, {
      onSuccess: () => {
        navigate({ to: "/escolher-empresa" });
      },
      onError: () => {
        setError("form", { message: "username ou senha estão incorretos" });
      },
    });
  }

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-2">
      <aside className="relative isolate min-h-[18rem] overflow-hidden bg-sidebar p-lg text-sidebar-foreground sm:p-xl lg:min-h-svh lg:p-[calc(var(--space-xl)*1.5)]">
        <div className="absolute inset-0" aria-hidden="true">
          <span className="absolute top-[16%] left-[13%] h-[34%] w-[42%] -rotate-12 rounded border border-primary-foreground/20 bg-primary/80" />
          <span className="absolute top-[6%] right-[7%] h-[48%] w-[35%] rotate-12 rounded border border-primary-foreground/15 bg-primary/35" />
          <span className="absolute right-[-12%] bottom-[-24%] aspect-square w-[64%] rounded-full border-[clamp(2rem,5vw,4.5rem)] border-primary/75" />
          <span className="absolute bottom-[20%] left-[17%] aspect-square w-[18%] rounded-full bg-primary" />
          <span className="absolute right-[19%] bottom-[17%] h-[15%] w-[33%] rotate-12 rounded bg-primary/45" />
        </div>

        <header className="absolute inset-0 z-10 flex items-center justify-center px-xl">
          <h1 className="text-center text-[clamp(3.75rem,7vw,7rem)] leading-none tracking-[-0.04em]">
            MultiERP
          </h1>
        </header>

        <p className="absolute bottom-lg left-lg z-10 max-w-[18rem] text-sm-body text-sidebar-foreground/65 sm:bottom-xl sm:left-xl lg:bottom-[calc(var(--space-xl)*1.5)] lg:left-[calc(var(--space-xl)*1.5)]">
          Gestão clara para uma operação em movimento.
        </p>
      </aside>

      <main className="flex min-h-[calc(100svh-18rem)] items-center justify-center px-lg py-[calc(var(--space-xl)*2)] sm:px-xl lg:min-h-svh lg:px-[calc(var(--space-xl)*2)]">
        <section className="w-full max-w-[26rem]" aria-labelledby="login-title">
          <header>
            <p className="text-sm-body font-semibold tracking-[0.14em] text-primary uppercase">
              Bem-vindo de volta
            </p>
            <h2
              className="mt-sm text-lg-display tracking-[-0.02em]"
              id="login-title"
            >
              Acesse sua conta
            </h2>
            <p className="mt-sm text-sm-body text-muted-foreground">
              Informe seus dados para continuar no MultiERP.
            </p>
          </header>

          <form
            className="mt-xl grid gap-lg"
            onSubmit={handleSubmit(signInSubmit)}
          >
            <Field className="grid gap-sm">
              <FieldLabel
                className="text-sm-body font-medium"
                htmlFor="username"
              >
                Usuário
              </FieldLabel>
              <div className="relative">
                <UserRound
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-md size-4 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.8}
                />
                <Input
                  autoCapitalize="none"
                  autoComplete="username"
                  className="h-12 rounded bg-card pr-md pl-11 text-sm-body"
                  id="username"
                  placeholder="Digite seu usuário"
                  required
                  spellCheck={false}
                  type="text"
                  {...register("username", { required: "username é obrigatório" })}
                />
              </div>
              {errors.username && (
                <FieldError> {errors.username.message} </FieldError>
              )}
            </Field>

            <Field className="grid gap-sm">
              <FieldLabel
                className="text-sm-body font-medium"
                htmlFor="password"
              >
                Senha
              </FieldLabel>
              <div className="relative">
                <LockKeyhole
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-md size-4 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.8}
                />
                <Input
                  autoComplete="current-password"
                  className="h-12 rounded bg-card pr-md pl-11 text-sm-body"
                  id="password"
                  placeholder="Digite sua senha"
                  required
                  type="password"
                  {...register("password", { required: "senha é obrigatória" })}
                />
                {errors.password && (
                  <FieldError> {errors.password.message} </FieldError>
                )}
              </div>
            </Field>

            <Button
              className="h-12 w-full rounded px-lg text-sm-body font-semibold"
              type="submit"
            >
              Entrar
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
}
