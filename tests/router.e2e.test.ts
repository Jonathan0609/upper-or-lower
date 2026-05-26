import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "../src/server.ts";

test("command upper transforms message into UPPERCASE", async () => {
	const app = createServer();

	const message = "Coloque essa mensagem em uppercase";

	const expected = message.toUpperCase();

	const response = await app.inject({
		method: "POST",
		url: "/chat",
		body: {
			question: message,
		},
	});

	assert.equal(response.statusCode, 200);
	assert.equal(response.body, expected);
});

test("command upper transforms message into LOWERCASE", async () => {
	const app = createServer();

	const message = "COLOQUE ESSA MENSAGEM EM LOWERCASE";

	const expected = message.toLowerCase();

	const response = await app.inject({
		method: "POST",
		url: "/chat",
		body: {
			question: message,
		},
	});

	assert.equal(response.statusCode, 200);
	assert.equal(response.body, expected);
});

test("command upper transforms message into UNKNOWN", async () => {
	const app = createServer();

	const message = "Olá como vai?!";

	const expected = "Não sei que comando é esse!";

	const response = await app.inject({
		method: "POST",
		url: "/chat",
		body: {
			question: message,
		},
	});

	assert.equal(response.statusCode, 200);
	assert.equal(response.body, expected);
});
