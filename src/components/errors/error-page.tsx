import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ReadOnlyScope } from "#/components/read-only-scope";
import { buttonVariants } from "#/components/ui/button";

export function ErrorPage({
	code,
	title,
	children,
	actions,
}: {
	code: string;
	title: string;
	children: ReactNode;
	actions?: ReactNode;
}) {
	return (
		<section
			role="alert"
			className="mx-auto flex min-h-[50svh] max-w-2xl flex-col items-start justify-center gap-md px-xl py-xl"
		>
			<p className="text-sm-body text-muted-foreground">{code}</p>
			<h1 className="text-xl-display">{title}</h1>
			<p className="text-sm-body text-muted-foreground">{children}</p>
			<ReadOnlyScope readOnly={false}>
				<div className="flex flex-wrap gap-sm">
					{actions}
					<Link to="/home" className={buttonVariants({ variant: "outline" })}>
						Ir para o início
					</Link>
				</div>
			</ReadOnlyScope>
		</section>
	);
}
