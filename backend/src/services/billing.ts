export const BillingService = {
  async createInvoice(hotelId: string, amountUsd: number) {
    // TODO: 调用第三方支付网关创建账单
    return { invoiceId: "demo-" + Date.now(), amountUsd };
  },
  async verifyPayment(invoiceId: string) {
    // TODO: 核查支付是否成功
    return true;
  },
};
