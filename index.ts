import { AIMessage, HumanMessage, type BaseMessage } from "@langchain/core/messages";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import fs from "fs";
import { z } from "zod";

const ai = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const State = Annotation.Root({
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

const routingTool = {
  name: "routing_tool",
  description: "Selecione o próximo estado",
  schema: z.object({
    next: z.enum(["financial_specialist", "scheduling_specialist", "comms_specialist", "END"]),
  })
}

const supervisor = async (state: typeof State.State) => {
  console.log(`Supervisor escolhendo o proximo`);

  const aiWithTool = ai.bindTools([routingTool], {
    tool_choice: "routing_tool",
  });

  const aiResponse = await aiWithTool.invoke("Escolha um desses próximos estados: \n1. financial_specialist\n2. scheduling_specialist\n3. comms_specialist\n4.END\nResponda apenas com o nome do especialista escolhido sem quebra de linha.");

  if (aiResponse.tool_calls) {
    return { nextNode: aiResponse.tool_calls?.[0]?.args.next };
  } else {
    return { nextNode: "END" };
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