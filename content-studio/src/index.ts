import { HumanMessage } from "@langchain/core/messages";
import { supervisor } from "./agents/supervisor.js";

const topic = process.argv[2] ?? "The rise of edge computing";

console.log(`📰 Content studio starting on: ${topic}\n`);

const result = await supervisor.invoke({
    messages: [new HumanMessage(`Create a content package about: ${topic}`)],
});

console.log(`\n${result.messages.at(-1)?.content}`);



// // Debugging view: watch the agent think → act → observe
// for (const message of result.messages) {
//     const type = message.getType();
//     const preview = String(message.content).slice(0, 120);
//     console.log(`[${type}] ${preview}\n`);
// }