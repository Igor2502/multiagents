import { AIMessage, HumanMessage, type BaseMessage } from "@langchain/core/messages";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import fs from "fs";

const State = Annotation.Root({
  input: Annotation<HumanMessage>,
  output: Annotation<BaseMessage[]>({
    reducer: (currOutput, newOutput) => currOutput.concat(newOutput),
    default: () => []
  }),
  executedNodes: Annotation<number>({
    reducer: (currExecuted, newExecuted) => currExecuted + 1,
    default: () => 0
  })
});

const supervisor = (state: typeof State.State) => {
  console.log(`Supervisor escolhendo o proximo`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}

const financialSpecialist = (state: typeof State.State) => {
  console.log(`financialSpecialist chamado`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}

const schedulingSpecialist = (state: typeof State.State) => {
  console.log(`schedulingSpecialist chamado`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}

const commsSpecialist = (state: typeof State.State) => {
  console.log(`commsSpecialist chamado`);
  return {
    executedNodes: 1,
    output: [new AIMessage("olá da IA")]
  }
}

const graph = new StateGraph(State)
  .addNode("supervisor", supervisor)
  .addNode("financial_specialist", financialSpecialist)
  .addNode("scheduling_specialist", schedulingSpecialist)
  .addNode("comms_specialist", commsSpecialist)
  .addEdge(START, "supervisor")
  .addConditionalEdges("supervisor", (state: typeof State.State) => {
    if (state.executedNodes == 0) {
      return "financial_specialist";
    } else if (state.executedNodes == 1) {
      return "scheduling_specialist";
    } else if (state.executedNodes == 2) {
      return "comms_specialist";
    } else {
      return "END";
    }
  })
  .addEdge("financial_specialist", "supervisor")
  .addEdge("scheduling_specialist", "supervisor")
  .addEdge("comms_specialist", "supervisor")
  .compile();

const result = await graph.invoke({ input: new HumanMessage("Olá") });
console.log(result);

const drawableGraph = await graph.getGraphAsync();
const graphImg = await drawableGraph.drawMermaidPng();
const graphArrayBuffer = await graphImg.arrayBuffer();

fs.writeFileSync("graph.png", new Uint8Array(graphArrayBuffer));