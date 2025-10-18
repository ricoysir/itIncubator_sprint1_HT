"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupApp = void 0;
const express_1 = __importDefault(require("express"));
const drivers_router_1 = require("./drivers/routers/drivers.router");
const testing_router_1 = require("./testing/routers/testing.router");
const paths_1 = require("./core/paths/paths");
const setup_swagger_1 = require("./core/swagger/setup-swagger");
const setupApp = (app) => {
    app.use(express_1.default.json());
    app.get('/', (req, res) => {
        res.status(200).send('Hello world!');
    });
    app.use(paths_1.DRIVERS_PATH, drivers_router_1.driversRouter);
    app.use(paths_1.TESTING_PATH, testing_router_1.testingRouter);
    (0, setup_swagger_1.setupSwagger)(app);
    return app;
};
exports.setupApp = setupApp;
