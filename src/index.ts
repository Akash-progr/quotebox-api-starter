import app from "./app";
import { loadConfig } from "./config";

function startServer(): void {
  try {
    const { port } = loadConfig(process.env);

    app.listen(port, () => {
      console.log(`QuoteBox is running at http://localhost:${port}`);
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown startup error";

    console.error(`QuoteBox startup failed: ${message}`);
    process.exitCode = 1;
  }
}

startServer();