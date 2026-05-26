import { AIMessage } from "langchain";
import type { GraphState } from "../graph.ts";

export function fallbackNode(state: GraphState) {
	const message = "Não sei que comando é esse!";
	const fallbackMessage = new AIMessage(message).content.toString();

	return {
		...state,
		output: fallbackMessage,
	};
}
