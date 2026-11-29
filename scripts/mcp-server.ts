import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    ListResourcesRequestSchema,
    ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Game Data Imports
import { monsters } from "../src/data/monsters";
import { chapters } from "../src/data/chapters";
import { items } from "../src/data/items";
import { questions } from "../src/data/questions";
import { afalQuestions as q_afal } from "../src/data/questions_afal";
import { awamilQuestions as q_awamil } from "../src/data/questions_awamil";
import { dhamirQuestions as q_dhamir } from "../src/data/questions_dhamir";
import { questionsIrab as q_irab } from "../src/data/questions_irab";
import { harakatQuestions as questions_harakat } from "../src/data/questions_harakat";
import { manshubatQuestions as q_manshubat } from "../src/data/questions_manshubat";

// Define a map of resources
const resources: Record<string, { name: string, data: any, description: string }> = {
    "game://monsters": { name: "Monsters", data: monsters, description: "All game monsters" },
    "game://chapters": { name: "Chapters", data: chapters, description: "Game chapters and progression" },
    "game://items": { name: "Items", data: items, description: "In-game items" },
    "game://questions/general": { name: "General Questions", data: questions, description: "General pool of questions" },
    "game://questions/afal": { name: "Afal Questions", data: q_afal, description: "Questions about verbs (Afal)" },
    "game://questions/awamil": { name: "Awamil Questions", data: q_awamil, description: "Questions about governing agents (Awamil)" },
    "game://questions/dhamir": { name: "Dhamir Questions", data: q_dhamir, description: "Questions about pronouns (Dhamir)" },
    "game://questions/irab": { name: "Irab Questions", data: q_irab, description: "Questions about grammatical analysis (Irab)" },
    "game://questions/harakat": { name: "Harakat Questions", data: questions_harakat, description: "Questions about vowel marks (Harakat)" },
    "game://questions/manshubat": { name: "Manshubat Questions", data: q_manshubat, description: "Questions about accusative nouns (Manshubat)" },
};

const server = new Server(
    {
        name: "path-of-kalam-server",
        version: "1.0.0",
    },
    {
        capabilities: {
            resources: {},
        },
    }
);

server.setRequestHandler(ListResourcesRequestSchema, async () => {
    return {
        resources: Object.keys(resources).map((uri) => ({
            uri,
            name: resources[uri].name,
            description: resources[uri].description,
            mimeType: "application/json",
        })),
    };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    const resource = resources[request.params.uri];

    if (!resource) {
        throw new Error(`Resource not found: ${request.params.uri}`);
    }

    return {
        contents: [
            {
                uri: request.params.uri,
                mimeType: "application/json",
                text: JSON.stringify(resource.data, null, 2),
            },
        ],
    };
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
