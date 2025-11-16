import { AIMessage } from "@langchain/core/messages";
import type { State } from "./state.js";

export const financialSpecialist = (state: typeof State.State) => {
  console.log(`financialSpecialist chamado`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}