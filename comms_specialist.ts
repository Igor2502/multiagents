import { AIMessage } from "@langchain/core/messages";
import type { State } from "./state.js";

export const commsSpecialist = (state: typeof State.State) => {
  console.log(`commsSpecialist chamado`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}