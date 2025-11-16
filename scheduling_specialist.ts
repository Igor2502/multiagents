import { HumanMessage } from "@langchain/core/messages";
import type { State } from "./state";

export const schedulingSpecialist = (state: typeof State.State) => {
  console.log(`schedulingSpecialist chamado`);
  return {
    messages: [new HumanMessage("olá da IA")]
  }
}