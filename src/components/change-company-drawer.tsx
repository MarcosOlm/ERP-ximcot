import { BuildingsIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import type { ReactElement } from "react";
import { Button } from "./ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "./ui/drawer";

const companies = [
	"TOCMIX MATRIZ",
	"TOCMIX F01",
	"TOCMIX F02",
	"TOCMIX F03",
	"QUALYSOM SERRA",
	"QUALYSOM JP",
];

export function ChangeCompanyDrawer({ children }: { children: ReactElement }) {
	return (
		<Drawer swipeDirection="left">
			<DrawerTrigger render={children} />
			<DrawerContent className="dark border-sidebar-border bg-sidebar text-sidebar-foreground sm:[--drawer-content-width:26rem]">
				<DrawerHeader className="gap-md border-b border-sidebar-border p-xl pb-lg text-left">
					<div className="flex items-start justify-between gap-md">
						<div className="space-y-sm">
							<DrawerTitle className="font-display text-md-display font-normal text-sidebar-foreground">
								Trocar empresa
							</DrawerTitle>
							<DrawerDescription className="text-sm-body text-sidebar-foreground/55">
								Selecione a empresa que deseja acessar.
							</DrawerDescription>
						</div>
						<DrawerClose
							aria-label="Fechar"
							render={
								<Button
									className="size-xl rounded border-sidebar-border bg-transparent text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
									size="icon"
									variant="outline"
								/>
							}
						>
							<XIcon className="size-md" />
						</DrawerClose>
					</div>

					<div className="flex items-center gap-md rounded border border-sidebar-border bg-sidebar-accent/50 p-md">
						<span className="flex size-xl shrink-0 items-center justify-center bg-primary text-primary-foreground rounded">
							<BuildingsIcon className="size-md" weight="duotone" />
						</span>
						<span className="min-w-0 flex-1">
							<span className="block text-xs font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
								Empresa atual
							</span>
							<span className="mt-0.5 block truncate text-sm-body font-medium text-sidebar-foreground">
								MUSICPRO JP
							</span>
						</span>
						<CheckIcon
							className="size-md shrink-0 text-primary"
							weight="bold"
						/>
					</div>
				</DrawerHeader>

				<section className="min-h-0 flex-1 overflow-y-auto px-xl py-lg">
					<h3 className="mb-sm text-xs font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
						Outras empresas
					</h3>
					<ul
						className="divide-y divide-sidebar-border"
						aria-label="Empresas disponíveis"
					>
						{companies.map((company) => (
							<li key={company}>
								<button
									className="group flex w-full items-center gap-md py-md text-left outline-none transition-colors hover:text-primary focus-visible:text-primary"
									type="button"
								>
									<span className="flex size-xl shrink-0 items-center justify-center border border-sidebar-border rounded text-sidebar-foreground/50 transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
										<BuildingsIcon className="size-md" weight="duotone" />
									</span>
									<span className="min-w-0 flex-1 truncate text-sm-body font-medium">
										{company}
									</span>
									<span className="text-xs text-sidebar-foreground/35 transition-colors group-hover:text-primary">
										Acessar
									</span>
								</button>
							</li>
						))}
					</ul>
				</section>

				<DrawerFooter className="border-t border-sidebar-border p-4">
					<DrawerClose
						render={
							<Button
								className="border-sidebar-border rounded bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
								size="lg"
								variant="outline"
							/>
						}
					>
						Cancelar
					</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}
