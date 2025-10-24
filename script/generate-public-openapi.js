const fs = require("fs");
const path = require("path");

const fullSpec = require("../openapi/openapi.json");

// Only include public endpoints
const publicPaths = {
  "/post/{id}": fullSpec.paths["/post/{id}"],
  "/user/{id}/profile": fullSpec.paths["/user/{id}/profile"]
};

const publicSpec = {
  ...fullSpec,
  info: {
    title: "Content Moderation API - Public Documentation",
    version: "1.0.0"
  },
  paths: publicPaths
};

// Write to new file
const outputPath = path.join(__dirname, "../openapi/public-openapi.yaml");
fs.writeFileSync(outputPath, JSON.stringify(publicSpec, null, 2));

console.log("Public OpenAPI spec generated successfully!");