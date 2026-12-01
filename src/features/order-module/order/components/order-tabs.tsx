import { useCallback, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { getOrder } from "../order-service";
import type { Order } from "../order-type";
import { OrderForm } from "./order-form";
import { OrderItemForm } from "./order-item-form";

type Data = {
	deposits: { id: string; name: string }[];
	sellers: { id: string; name: string }[];
	clients: { id: string; name: string }[];
	operations: { id: string; name: string }[];
	products: { id: string; code: string; description: string }[];
};
export function OrderTabs({
	initialOrder,
	data,
	readOnly = false,
}: {
	initialOrder?: Order;
	readOnly?: boolean;
	data: Data;
}) {
	const [order, setOrder] = useState(initialOrder);
	const [active, setActive] = useState("general");
	const [waiting, setWaiting] = useState(false);
	const pendingTab = useRef<string | null>(null);
	const [submitOrder, setSubmitOrder] = useState<(() => Promise<void>) | null>(
		null,
	);
	const registerSubmit = useCallback(
		(submit: (() => Promise<void>) | null) =>
			setSubmitOrder(submit ? () => submit : null),
		[],
	);
	async function changeTab(next: string) {
		if (next === "general") {
			pendingTab.current = null;
			setWaiting(false);
			setActive(next);
			return;
		}
		if (order) {
			setActive(next);
			return;
		}
		if (!submitOrder || waiting) return;
		pendingTab.current = next;
		setWaiting(true);
		try {
			await submitOrder();
		} catch {
			pendingTab.current = null;
			setWaiting(false);
		}
	}
	async function refresh() {
		if (order)
			setOrder({
				...(await getOrder(order.id)),
				branchForeignId: order.branchForeignId,
			});
	}
	return (
		<Tabs value={active} onValueChange={(value) => void changeTab(value)}>
			<TabsList variant="line" className="w-full justify-start">
				<TabsTrigger value="general">Dados gerais</TabsTrigger>
				<TabsTrigger
					value="items"
					className={
						waiting
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Itens
				</TabsTrigger>
			</TabsList>
			<TabsContent value="general">
				<fieldset disabled={readOnly}>
					<OrderForm
						order={order}
						sellers={data.sellers}
						clients={data.clients}
						operations={data.operations}
						deposits={data.deposits}
						registerSubmit={registerSubmit}
						onFailed={() => {
							pendingTab.current = null;
							setWaiting(false);
						}}
						onSaved={(saved) => {
							setOrder(saved);
							if (pendingTab.current) {
								setActive(pendingTab.current);
								pendingTab.current = null;
								setWaiting(false);
							}
						}}
					/>
				</fieldset>
			</TabsContent>
			<TabsContent value="items">
				<fieldset disabled={readOnly}>
					{order && (
						<OrderItemForm
							order={order}
							products={data.products}
							onSaved={refresh}
						/>
					)}
				</fieldset>
			</TabsContent>
		</Tabs>
	);
}
