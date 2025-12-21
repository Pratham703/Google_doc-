import { END, START, StateGraph, Annotation } from "@langchain/langgraph/web";
import { BaseMessage } from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "llama-3.1-8b-instant",
  configuration: {
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    baseURL: import.meta.env.VITE_OPENAI_BASE_URL,
  },
});

const GraphState = Annotation.Root({
  messages: Annotation<BaseMessage[]>({
    reducer: (x, y) => x.concat(y),
  }),
  input: Annotation<string>(),
});

const nodeFn = async (_state: typeof GraphState.State) => {
  const response = await llm.invoke(_state.input);
  console.log(response);

  return {
    messages: [response],
  };
};

const workflow = new StateGraph(GraphState)
  .addNode("node", nodeFn)
  .addEdge(START, "node")
  .addEdge("node", END);

export const app = workflow.compile({});
