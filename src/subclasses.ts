import { Tamagotchi } from "./tamagotchi.js";

export class Sueleymann extends Tamagotchi {
    protected readonly hungerPerRound = 3;

    constructor(name = 'Süleymann', hunger = 70, mood = 70, energy = 80) {
        super(name, hunger, mood, energy)
    }
}

export class Henrik extends Tamagotchi {
    protected readonly hungerPerRound = 5;

    constructor(name = 'Henrik', hunger = 50, mood = 60, energy = 20) {
        super(name, hunger, mood, energy)
    }
}

export class JanFath extends Tamagotchi {
    protected readonly hungerPerRound = 9;

    constructor(name = 'Jan', hunger = 20, mood = 50, energy = 50) {
        super(name, hunger, mood, energy);
    }

    question(): string {
        return 'Dürfen wir heimgehen?'
    }
}