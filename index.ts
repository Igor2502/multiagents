import { HumanMessage } from "@langchain/core/messages";
import { START, StateGraph } from "@langchain/langgraph";
import fs from "fs";
import { commsSpecialist } from "./comms_specialist";
import { financialSpecialist } from "./financial_specialist";
import { schedulingSpecialist } from "./scheduling_specialist";
import { State } from "./state";
import { supervisor } from "./supervisor";


const graph = new StateGraph(State)
  .addNode("supervisor", supervisor)
  .addNode("financial_specialist", financialSpecialist)
  .addNode("scheduling_specialist", schedulingSpecialist)
  .addNode("comms_specialist", commsSpecialist)
  .addEdge(START, "supervisor")
  .addConditionalEdges("supervisor", (state: typeof State.State) => {
    return state.nextNode;
  })
  .addEdge("financial_specialist", "supervisor")
  .addEdge("scheduling_specialist", "supervisor")
  .addEdge("comms_specialist", "supervisor")
  .compile();

const result = await graph.invoke({ messages: [new HumanMessage("Olá quero consultar o valor do meu boleto")] });
console.log(result);

const drawableGraph = await graph.getGraphAsync();
const graphImg = await drawableGraph.drawMermaidPng();
const graphArrayBuffer = await graphImg.arrayBuffer();

fs.writeFileSync("graph.png", new Uint8Array(graphArrayBuffer));