import type { BaseMessage, HumanMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

export const State = Annotation.Root({
  nextNode: Annotation<string>,
  messages: Annotation<BaseMessage[]>({
    reducer: (currOutput, newOutput) => currOutput.concat(newOutput),
    default: () => []
  }),
});