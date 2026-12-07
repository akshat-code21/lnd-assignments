import { config, assertConfig } from "./config.js";
import { createApp } from "./app.js";

assertConfig();
createApp().listen(config.port, () => {
  console.log(`Interview Feedback System listening on http://localhost:${config.port} (model: ${config.model})`);
});
