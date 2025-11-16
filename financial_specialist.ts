import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import type { State } from "./state";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ai } from "./google_genai";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const payBill = new DynamicStructuredTool({
  name: "pay_bill",
  description: "Pagar a conta do usuário",
  schema: z.object({}),
  func: async () => {
    console.log(`Pagando conta`);
    return "Conta paga com sucesso";
  }
});

const getBill = new DynamicStructuredTool({
  name: "get_bill",
  description: "Pegar o valor da conta do usuário",
  schema: z.object({}),
  func: async () => {
    console.log(`Buscando valor da conta...`);
    return "Sua conta tem o valor de R$ 150,00";
  }
});

const createBill = new DynamicStructuredTool({
  name: "get_bill",
  description: "Cria um novo boleto para ser paga",
  schema: z.object({
    price: z.number().describe("O valor do boleto em reais"),
  }),
  func: async () => {
    console.log(`Gerando conta...`);
    return "Boleto gerada com sucesso";
  }
});

const agent = createReactAgent({
  llm: ai,
  tools: [payBill, getBill, createBill],
  prompt: new SystemMessage("Você é um analista financeiro de um consultório, analise a conversa e tome a melhor ação para atender o usuário.")
});

export const financialSpecialist = async (state: typeof State.State) => {
  console.log(`financialSpecialist chamado`);

  const result = await agent.invoke(state);

  const response = result.messages[result.messages.length - 1].content;

  return {
    messages: [new HumanMessage({
      content: `Financial Specialist: ${response}`
    })]
  }
}