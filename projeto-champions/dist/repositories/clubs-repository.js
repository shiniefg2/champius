"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAllClubs = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const database = [
    {
        id: 1,
        name: "Real Madrid",
    },
    { id: 2, name: "Barcelona"
    },
    { id: 3,
        name: "Manchester City"
    },
    { id: 4,
        name: "Arsenal"
    },
    { id: 5,
        name: "Manchester United"
    },
    { id: 6,
        name: "Bayern Munich"
    },
    { id: 7,
        name: "Sevilla"
    },
    { id: 8,
        name: "Napoli"
    },
    { id: 9,
        name: "Benfica"
    },
    { id: 10,
        name: "Feyenoord"
    },
];
const findAllClubs = () => __awaiter(void 0, void 0, void 0, function* () {
    const data = yield promises_1.default.readFile("./src/data/clubs.json", "utf-8");
    const clubs = JSON.parse(data);
    return clubs;
});
exports.findAllClubs = findAllClubs;
