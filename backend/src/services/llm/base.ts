export interface LLMProvider {
  /**
   * 参数
   * - hotelId/roomId：用于日志或多租户隔离（如有需求）
   * - userMessage：原始访客语言的文字
   * 返回：**已经翻译为访客母语** 的回复文本
   */
  chat(params: {
    hotelId: string;
    roomId: string;
    userMessage: string;
  }): Promise<string>;
}
