import { config, assertConfig } from "./config.js";
import { createApp } from "./app.js";

assertConfig(); // fails fast without printing secrets
createApp().listen(config.port, () => {
  console.log(`Customer Support Assistant listening on http://localhost:${config.port} (model: ${config.model})`);
});
