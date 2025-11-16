import { z } from "zod";
import { ai } from "./google_genai.js";
import type { State } from "./state.js";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";

const routingTool = {
  name: "routing_tool",
  description: "Selecione o próximo estado",
  schema: z.object({
    next: z.enum(["financial_specialist", "scheduling_specialist", "comms_specialist", "END"]),
  })
}

const prompt = ChatPromptTemplate.fromMessages([
  ["system", "Você é um supervisor de um consultório, tome a melhor ação para atender a necessidade do cliente com base na conversa a seguir:"],
  new MessagesPlaceholder("messages"),
  ["human", "Escolha um desses próximos estados: \n1. financial_specialist\n2. scheduling_specialist\n3. comms_specialist\n4.END (Estado final caso não tenha mais nada para fazer)\nResponda apenas com o nome do especialista escolhido sem quebra de linha."],
]);

export const supervisor = async (state: typeof State.State) => {
  console.log(`Supervisor escolhendo o proximo`);
  console.log(state.messages);

  const aiWithTool = ai.bindTools([routingTool], {
    tool_choice: "routing_tool",
  });

  const aiResponse = await prompt.pipe(aiWithTool).invoke({ messages: state.messages });

  if (aiResponse.tool_calls) {
    return { nextNode: aiResponse.tool_calls?.[0]?.args.next };
  } else {
    return { nextNode: "END" };
  }
}