import { ClubModel } from "../models/club-model";
import fs from "fs/promises";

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

export const findAllClubs = async (): Promise<ClubModel[]> => {
  const data = await fs.readFile("./src/data/clubs.json", "utf-8");
  const clubs: ClubModel[] = JSON.parse(data);
  return clubs;
};
