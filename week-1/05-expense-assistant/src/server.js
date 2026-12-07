import { config, assertConfig } from "./config.js";
import { createApp } from "./app.js";

assertConfig();
createApp().listen(config.port, () => {
  console.log(`Smart Expense Assistant listening on http://localhost:${config.port} (model: ${config.model})`);
});
