import type { BaseMessage, HumanMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

export const State = Annotation.Root({
  input: Annotation<HumanMessage>,
  output: Annotation<BaseMessage[]>({
    reducer: (currOutput, newOutput) => currOutput.concat(newOutput),
    default: () => []
  }),
  executedNodes: Annotation<number>({
    reducer: (currExecuted, newExecuted) => currExecuted + 1,
    default: () => 0
  }),
  nextNode: Annotation<string>,
});