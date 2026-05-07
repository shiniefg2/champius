"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./routes"));
const cors_1 = __importDefault(require("cors"));
function createApp() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.use("/api", routes_1.default);
    const corsOptions = {
        origin: ["http://felipao.sistem.com", "http://gov.br"],
        methods: ["GET", "UPDATE"],
    };
    app.use((0, cors_1.default)());
    return app;
}
exports.default = createApp;
