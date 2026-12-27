import assert from "node:assert/strict";
import { test } from "node:test";
import { ORGANIZATION_NAME } from "./config.js";
import { greeting } from "./greeting.js";

test("greets the person on behalf of the configured organization", () => {
  assert.equal(greeting("Ana"), `Hola, Ana. Bienvenido a ${ORGANIZATION_NAME}.`);
});
