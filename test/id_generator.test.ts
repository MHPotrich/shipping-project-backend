import { test, describe } from "node:test";
import assert from "node:assert/strict";
import IdGenerator from "../build/util/id_generator.js";

describe("util - id_generator", () => {
	test("Generate id", () => {
		assert(IdGenerator.generateId() > 0);
	});
});
