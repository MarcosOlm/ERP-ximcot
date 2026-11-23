import type { QueryClient } from "@tanstack/react-query";
import { usersOptions } from "#/features/access-module/user/user-hook";
import { paymentMethodsOptions } from "#/features/cashier-module/payment-method/payment-method-hook";
import { bankAccountsOptions } from "#/features/company-module/bank-account/bank-account-hook";
import { ordersOptions } from "#/features/order-module/order/order-hook";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { productsOptions } from "#/features/product-module/product/product-hook";
import { depositsOptions } from "../deposit/deposit-hook";
import { operationsOptions } from "../operation/operation-hook";
export async function loadInvoiceFormData(queryClient: QueryClient) {
	const [
		operations,
		partners,
		orders,
		products,
		deposits,
		accounts,
		users,
		methods,
	] = await Promise.all([
		queryClient.ensureQueryData(operationsOptions()),
		queryClient.ensureQueryData(partnersOptions()),
		queryClient.ensureQueryData(ordersOptions()),
		queryClient.ensureQueryData(productsOptions()),
		queryClient.ensureQueryData(depositsOptions()),
		queryClient.ensureQueryData(bankAccountsOptions()),
		queryClient.ensureQueryData(usersOptions()),
		queryClient.ensureQueryData(paymentMethodsOptions()),
	]);
	return {
		operations,
		partners,
		orders,
		products,
		deposits,
		accounts,
		users,
		methods,
	};
}
