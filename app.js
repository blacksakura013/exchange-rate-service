const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const swaggerDocument = YAML.load("./swagger.yaml");

app.use(express.json());

// routes
app.use("/api", require("./routes/exchangeRate.routes"));

// start cron job
require("./jobs/exchangeRate.job");

module.exports = app;



// swagger ui
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
