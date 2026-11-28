export type ListQuery = {
	search?: string;
	page?: number;
	size?: number;
};
export type ProductFilters = ListQuery & {
	code?: string;
	description?: string;
	isEnable?: boolean;
	manufactorForeignId?: string;
	productTypeForeignId?: string;
};
export type PartnerFilters = ListQuery & {
	name?: string;
	document?: string;
	isEnable?: boolean;
	partnerTypeForeignId?: string;
};
export type OrderFilters = ListQuery & {
	orderNumber?: number;
	clientForeignId?: string;
	sellerForeignId?: string;
	operationForeignId?: string;
};
export type InvoiceFilters = ListQuery & {
	invoiceNumber?: number;
	partnerForeignId?: string;
	operationForeignId?: string;
	transporterForeignId?: string;
};
export type CashierSessionFilters = ListQuery & {
	isOpen?: boolean;
	dateFrom?: string;
	dateTo?: string;
};
export type PaymentFilters = ListQuery & {
	invoiceForeignId?: string;
	bankAccountForeignId?: string;
	cashierSessionForeignId?: string;
	isPaid?: boolean;
	dateFrom?: string;
	dateTo?: string;
};
