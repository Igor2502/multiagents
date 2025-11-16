import { HumanMessage } from "@langchain/core/messages";
import type { State } from "./state.js";

export const financialSpecialist = (state: typeof State.State) => {
  console.log(`financialSpecialist chamado`);
  return {
    messages: [new HumanMessage("Aqui esta sua conta: R$ 100,00. Pode terminar.")]
  }
}