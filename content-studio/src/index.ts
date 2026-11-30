

import { HumanMessage } from "@langchain/core/messages";
import { researchAgent } from "./agents/research-agent.js";

const topic = process.argv[2] ?? "The rise of edge computing";

console.log(`🔎 Researching: ${topic}\n`);

const result = await researchAgent.invoke({
    messages: [new HumanMessage(`Research this topic: ${topic}`)],
});

console.log(result.messages.at(-1)?.content);


// // Debugging view: watch the agent think → act → observe
// for (const message of result.messages) {
//     const type = message.getType();
//     const preview = String(message.content).slice(0, 120);
//     console.log(`[${type}] ${preview}\n`);
// }