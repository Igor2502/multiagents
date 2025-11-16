import { HumanMessage } from "@langchain/core/messages";
import { START, StateGraph } from "@langchain/langgraph";
import fs from "fs";
import { commsSpecialist } from "./comms_specialist.js";
import { financialSpecialist } from "./financial_specialist.js";
import { schedulingSpecialist } from "./scheduling_specialist.js";
import { State } from "./state.js";
import { supervisor } from "./supervisor.js";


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

const result = await graph.invoke({ input: new HumanMessage("Olá") });
console.log(result);

const drawableGraph = await graph.getGraphAsync();
const graphImg = await drawableGraph.drawMermaidPng();
const graphArrayBuffer = await graphImg.arrayBuffer();

fs.writeFileSync("graph.png", new Uint8Array(graphArrayBuffer));