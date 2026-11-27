import {Tamagochi} from './interfaces'

export class tamagochi implements Tamagochi {
    hunger: number;
    mood: number;
    energy: number;


    constructor(hunger: number, mood: number, energy: number) {
        this.hunger = hunger;
        this.mood = mood;
        this.energy = energy;
    }

    feed(foodValue = 10): void {
        if (this.hunger > 0 && this.hunger < 100) {
            this.hunger = this.hunger + foodValue;

            console.log('es wurde gespeist, dein treuer kompane hat nun einen Hungerwert von ' + this.hunger);
        }
    }
}

class smallTamagochi extends tamagochi {
    constructor(hunger: number, mood: number, energy: number) {
        super(hunger, mood, energy)
        this.hunger = 50;
        this.mood = 30;
        this.energy = 70;
    }

    feed() {
        console.log('kleiner Tamagochi isst..');
        super.feed();
    }
}

class largeTamagochi extends tamagochi {
    constructor(hunger: number, mood: number, energy: number) {
        super(hunger, mood, energy)
        this.hunger = 10;
        this.mood = 70;
        this.energy = 30;
    }
}