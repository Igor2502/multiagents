import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ai } from "./google_genai";
import type { State } from "./state";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const sendEmail = new DynamicStructuredTool({
  name: "send_email",
  description: "Envia um email para o usuário",
  schema: z.object({
    emailContent: z.string().describe("O conteúdo do email a ser enviado ao usuário"),
  }),
  func: async ({ emailContent }) => {
    console.log(`Enviando email...`);
    console.log(emailContent);
    return "Email enviado com sucesso";
  }
});

const agent = createReactAgent({
  llm: ai,
  tools: [sendEmail],
  prompt: new SystemMessage("Você é um secretário de um consultório, responsável por enviar comunicações para o cliente. Apenas envie o email, não espere nenhuma confirmação. Sumarize toda a conversa e todas as ações que foram feitas e envie um email para o cliente com essas informações.")
});

export const commsSpecialist = async (state: typeof State.State) => {
  console.log(`commsSpecialist chamado`);
  const result = await agent.invoke(state);

  const response = result.messages[result.messages.length - 1].content;

  return {
    messages: [new HumanMessage({
      content: `Comms Specialist: ${response}`
    })]
  }
}
