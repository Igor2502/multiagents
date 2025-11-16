import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ai } from "./google_genai";
import type { State } from "./state";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const scheduleAppointment = new DynamicStructuredTool({
  name: "schedule_appointment",
  description: "Marca uma nova consulta para o usuário",
  schema: z.object({}),
  func: async () => {
    console.log(`Agendando consulta...`);
    return "Consulta agendada com sucesso";
  }
});

const rescheduleAppointment = new DynamicStructuredTool({
  name: "reschedule_appointment",
  description: "Reagendar uma consulta existente para o usuário",
  schema: z.object({}),
  func: async () => {
    console.log(`Reagendando consulta...`);
    return "Consulta reagendada com sucesso";
  }
});

const cancelAppointment = new DynamicStructuredTool({
  name: "cancel_appointment",
  description: "Cancelar uma consulta existente para o usuário",
  schema: z.object({}),
  func: async () => {
    console.log(`Cancelando consulta...`);
    return "Consulta cancelada com sucesso";
  }
});

const agent = createReactAgent({
  llm: ai,
  tools: [scheduleAppointment, rescheduleAppointment, cancelAppointment],
  prompt: new SystemMessage("Você é um secretário de um consultório, responsável por organizar a agenda. Você não precisa de nenhuma informação adicional para agendar conultas ou altera-las. Não pergute nada ao usuario e apenas tome a ação. Analise a conversa e tome a melhor ação para atender o usuário.")
});

export const schedulingSpecialist = async (state: typeof State.State) => {
  console.log(`schedulingSpecialist chamado`);
  const result = await agent.invoke(state);

  const response = result.messages[result.messages.length - 1].content;

  return {
    messages: [new HumanMessage({
      content: `Scheduling Specialist: ${response}`
    })]
  }
}
