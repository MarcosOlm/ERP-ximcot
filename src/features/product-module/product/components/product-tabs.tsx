import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { getProduct } from "../product-service";
import type { Product } from "../product-type";
import { ProductForm } from "./product-form";
import { ProductHistoryTab } from "./product-history-tab";
import { ProductTaxForm } from "./product-tax-form";

type Data = {
	initialCode?: string;
	partners: { id: string; name: string }[];
	types: { id: string; type: string }[];
};

export function ProductTabs({
	initialProduct,
	data,
}: {
	initialProduct?: Product;
	data: Data;
}) {
	const [product, setProduct] = useState(initialProduct);
	const [active, setActive] = useState("product");
	const [waiting, setWaiting] = useState(false);
	const pendingTab = useRef<string | null>(null);
	const [submitProduct, setSubmitProduct] = useState<
		(() => Promise<void>) | null
	>(null);
	const queryClient = useQueryClient();
	const registerSubmit = useCallback(
		(submit: (() => Promise<void>) | null) =>
			setSubmitProduct(submit ? () => submit : null),
		[],
	);
	async function changeTab(next: string) {
		if (next === "product") {
			pendingTab.current = null;
			setWaiting(false);
			setActive(next);
			return;
		}
		if (product) {
			setActive(next);
			return;
		}
		if (!submitProduct || waiting) return;
		pendingTab.current = next;
		setWaiting(true);
		try {
			await submitProduct();
		} catch {
			pendingTab.current = null;
			setWaiting(false);
		}
	}
	async function refresh() {
		if (!product) return;
		setProduct(await getProduct(product.id));
		await queryClient.invalidateQueries({
			queryKey: ["product-module", "product"],
		});
	}
	return (
		<Tabs value={active} onValueChange={(value) => void changeTab(value)}>
			<TabsList variant="line" className="w-full justify-start">
				<TabsTrigger value="product">Dados gerais</TabsTrigger>
				<TabsTrigger
					value="tax"
					className={
						waiting
							? "after:opacity-100 after:animate-[invoice-loading_1s_ease-in-out_infinite] after:bg-primary"
							: ""
					}
				>
					Tributação
				</TabsTrigger>
				{initialProduct && <TabsTrigger value="history">Histórico</TabsTrigger>}
			</TabsList>
			<TabsContent value="product">
				<ProductForm
					key={product?.id ?? "new"}
					product={product}
					initialCode={data.initialCode}
					partners={data.partners}
					types={data.types}
					registerSubmit={registerSubmit}
					onFailed={() => {
						pendingTab.current = null;
						setWaiting(false);
					}}
					onSaved={(saved) => {
						setProduct(saved);
						if (pendingTab.current) {
							setActive(pendingTab.current);
							pendingTab.current = null;
							setWaiting(false);
						}
					}}
				/>
			</TabsContent>
			<TabsContent value="tax">
				{product && (
					<ProductTaxForm
						key={product.id}
						product={product}
						onSaved={refresh}
					/>
				)}
			</TabsContent>
			{initialProduct && (
				<TabsContent value="history">
					{active === "history" && (
						<ProductHistoryTab productId={initialProduct.id} />
					)}
				</TabsContent>
			)}
		</Tabs>
	);
}
