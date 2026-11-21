import { useCallback, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { getPartner } from "../partner-service";
import type { Partner } from "../partner-type";
import { PartnerForm } from "./partner-form";
import { PartnerTypeForm } from "./partner-type-form";
export function PartnerTabs({
	initialPartner,
	types,
}: {
	initialPartner?: Partner;
	types: { id: string; name: string }[];
}) {
	const [partner, setPartner] = useState(initialPartner);
	const [active, setActive] = useState("general");
	const [waiting, setWaiting] = useState(false);
	const pendingTab = useRef<string | null>(null);
	const [submitPartner, setSubmitPartner] = useState<
		(() => Promise<void>) | null
	>(null);
	const registerSubmit = useCallback(
		(submit: (() => Promise<void>) | null) =>
			setSubmitPartner(submit ? () => submit : null),
		[],
	);
	async function changeTab(next: string) {
		if (next === "general") {
			pendingTab.current = null;
			setWaiting(false);
			setActive(next);
			return;
		}
		if (partner) {
			setActive(next);
			return;
		}
		if (!submitPartner || waiting) return;
		pendingTab.current = next;
		setWaiting(true);
		try {
			await submitPartner();
		} catch {
			pendingTab.current = null;
			setWaiting(false);
		}
	}
	async function refresh() {
		if (partner) setPartner(await getPartner(partner.id));
	}
	return (
		<Tabs value={active} onValueChange={(value) => void changeTab(value)}>
			<TabsList variant="line" className="w-full justify-start">
				<TabsTrigger value="general">Dados gerais</TabsTrigger>
				<TabsTrigger
					value="types"
					className={
						waiting
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Tipos
				</TabsTrigger>
			</TabsList>
			<TabsContent value="general">
				<PartnerForm
					partner={partner}
					registerSubmit={registerSubmit}
					onFailed={() => {
						pendingTab.current = null;
						setWaiting(false);
					}}
					onSaved={(saved) => {
						setPartner(saved);
						if (pendingTab.current) {
							setActive(pendingTab.current);
							pendingTab.current = null;
							setWaiting(false);
						}
					}}
				/>
			</TabsContent>
			<TabsContent value="types">
				{partner && (
					<PartnerTypeForm partner={partner} types={types} onSaved={refresh} />
				)}
			</TabsContent>
		</Tabs>
	);
}
