import { z } from "zod";
import { ai } from "./google_genai.js";
import type { State } from "./state.js";

const routingTool = {
  name: "routing_tool",
  description: "Selecione o próximo estado",
  schema: z.object({
    next: z.enum(["financial_specialist", "scheduling_specialist", "comms_specialist", "END"]),
  })
}

export const supervisor = async (state: typeof State.State) => {
  console.log(`Supervisor escolhendo o proximo`);

  const aiWithTool = ai.bindTools([routingTool], {
    tool_choice: "routing_tool",
  });

  const aiResponse = await aiWithTool.invoke("Escolha um desses próximos estados: \n1. financial_specialist\n2. scheduling_specialist\n3. comms_specialist\n4.END\nResponda apenas com o nome do especialista escolhido sem quebra de linha.");

  if (aiResponse.tool_calls) {
    return { nextNode: aiResponse.tool_calls?.[0]?.args.next };
  } else {
    return { nextNode: "END" };
  }
}