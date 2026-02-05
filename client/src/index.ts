import { serve } from "bun";
import index from "./index.html";

const server = serve({



});

console.log(`🚀 Server running at ${server.url}`);
