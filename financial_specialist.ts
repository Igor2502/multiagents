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
})

const financialSpecialistAgent = createReactAgent({
  llm: ai,
  tools: [payBill],
  prompt: new SystemMessage("Você é um analista financeiro de um consultório, analise a conversa e tome a melhor ação para atender o usuário.")
})

export const financialSpecialist = async (state: typeof State.State) => {
  console.log(`financialSpecialist chamado`);

  const result = await financialSpecialistAgent.invoke(state);

  const financialSpecialistResponse = result.messages[result.messages.length - 1].content;

  return {
    messages: [new HumanMessage({
      // name: "financial_specialist",
      content: financialSpecialistResponse
    })]
  }
}