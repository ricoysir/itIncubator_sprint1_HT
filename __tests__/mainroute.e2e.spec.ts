import request from 'supertest';
import express from 'express';
import { setupApp } from "../src/setup-app";

describe('Main route API', () => {
    const app = express();
    setupApp(app);

    describe("GET /", () => {
        it("should return 'Hello world!'", async () => {
            const res = await request(app).get("/");
            expect(res.status).toBe(200);
            expect(res.text).toBe("Hello world!");
        });
    });
});