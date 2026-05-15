const { createClient } = require("redis");

const client = createClient({
  url: "redis://app-redis:6379",
}).on("error", (err) => console.log("Redis Client Error", err));

(async () => {
  await client.connect();
})();

module.exports = client;
