// SPDX-License-Identifier: Apache-2.0

const express = require("express");
const _ = require("lodash");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("SWE311 Lab 1.1 - License Compliance Audit");
});

app.get("/audit", (req, res) => {
  res.json({
    project: "SWE311 Lab 1.1",
    dependencies: ["Express", "Lodash", "MySQL2"],
    license: "Apache-2.0",
    status: "License audit project created"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});