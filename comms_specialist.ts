import { HumanMessage } from "@langchain/core/messages";
import type { State } from "./state";

export const commsSpecialist = (state: typeof State.State) => {
  console.log(`commsSpecialist chamado`);
  return {
    messages: [new HumanMessage("olá da IA")]
  }
}