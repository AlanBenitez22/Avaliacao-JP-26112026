import "dotenv/config";
import { app } from "./app.js";
import { migrate } from "./scripts/migrate.js";
import { seed } from "./scripts/seed.js";

const port = Number(process.env.PORT || 3000);

async function start() {
  await migrate();
  await seed();
  app.listen(port, "0.0.0.0", () => {
    console.log(`Taverna API listening on port ${port}`);
  });
}

start().catch(error => {
  console.error("Falha ao iniciar o servidor:", error);
  process.exit(1);
});
