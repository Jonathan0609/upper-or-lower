import type { BaseMessage } from "@langchain/core/messages";
import { END, MessagesZodMeta, START, StateGraph } from "@langchain/langgraph";
import { withLangGraph } from "@langchain/langgraph/zod";

import { z } from "zod/v3";
import { chatResponseNode } from "./nodes/chatResponseNode.ts";
import { fallbackNode } from "./nodes/fallbackNode.ts";
import { identifyIntentNode } from "./nodes/identifyIntentNode.ts";
import { lowerCaseNode } from "./nodes/lowerCaseNode.ts";
import { upperCaseNode } from "./nodes/upperCaseNode.ts";

const GraphState = z.object({
	messages: withLangGraph(z.custom<BaseMessage[]>(), MessagesZodMeta),
	output: z.string(),
	command: z.enum(["uppercase", "lowercase", "unknown"]),
});

export type GraphState = z.infer<typeof GraphState>;

export function buildGraph() {
	const workFlow = new StateGraph({
		stateSchema: GraphState,
	})
		.addNode("identifyIntent", identifyIntentNode)
		.addNode("chatResponse", chatResponseNode)
		.addNode("uppercase", upperCaseNode)
		.addNode("lowercase", lowerCaseNode)
		.addNode("fallback", fallbackNode)
		.addEdge(START, "identifyIntent")
		.addConditionalEdges(
			"identifyIntent",
			(state: GraphState) => {
				switch (state.command) {
					case "uppercase":
						return "uppercase";
					case "lowercase":
						return "lowercase";
					default:
						return "fallback";
				}
			},
			{ uppercase: "uppercase", lowercase: "lowercase", fallback: "fallback" },
		)
		.addEdge("uppercase", "chatResponse")
		.addEdge("lowercase", "chatResponse")
		.addEdge("fallback", "chatResponse")

		.addEdge("chatResponse", END);

	return workFlow.compile();
}
