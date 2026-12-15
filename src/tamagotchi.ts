import type { ITamagotchi, IResult, ISaveData, State } from './types.js';
import type { Food, Toy } from './usables.js';

export abstract class Tamagotchi implements ITamagotchi {
    private hungerValue: number;
    private moodValue: number;
    private energyValue: number;
    readonly name: string;
    abstract readonly hungerPerRound: number;

    constructor(name: string, hunger: number, mood: number, energy: number) {
        this.hungerValue = hunger;
        this.moodValue = mood;
        this.energyValue = energy;
        this.name = name;
    }

    private static limit(value: number): number {
        return Math.max(0, Math.min(100, Math.round(value)));
    }

    get hunger(): number { return this.hungerValue; }
    get mood(): number { return this.moodValue; }
    get energy(): number { return this.energyValue; }

    get currentState(): State {
        if (this.hungerValue === 0 || this.energyValue === 0 || this.moodValue === 0) {
            return 'RIP';
        }
        if (this.moodValue <= 15) return 'SAUER';
        if (this.energyValue <= 15) return 'MÜDI';
        return 'GESUND UND MUNTER';
    }

    feed(food: Food): IResult {
        if (this.currentState === 'RIP') return {success: false, message: 'Affe tot'};
        if (this.hungerValue === 100) {
            return {success: false, message: this.name + ' ist voll... Er will nicht essen..'};
        }
        this.hungerValue = Tamagotchi.limit(this.hungerValue + food.value);
        this.moodValue = Tamagotchi.limit(this.moodValue + 5);

        return {success: true, message: this.name + ' hat ' + food.name + ' gespeist!'};
    }

    play(toy: Toy): IResult {
        if (this.currentState === 'RIP') return {success: false, message: 'Affe tot'};
        if (this.currentState === 'MÜDI') return {success: false, message: this.name + ' ist zu müde um mit dem ' + toy.name + ' zu spielen...'}
        this.moodValue = Tamagotchi.limit(this.moodValue + toy.value);
        this.energyValue = Tamagotchi.limit(this.energyValue - 5);
        this.hungerValue = Tamagotchi.limit(this.hungerValue - 5);

        return {success: true, message: this.name + ' hat ganz toll mit dem ' + toy.name + ' gespielt!'};
    }

    sleep(): IResult {
        if (this.currentState === 'RIP') return {success: false, message: 'Affe tot'};
        if (this.energyValue >= 95) {
            return {success: false, message: this.name + ' kann nicht schlafen, er hat viel zu viel Energie!'}
        }
        this.energyValue = Tamagotchi.limit(this.energyValue + 10);
        this.hungerValue = Tamagotchi.limit(this.hungerValue - 5);
        this.moodValue = Tamagotchi.limit(this.moodValue + 5);

        return {success: true, message: this.name + ' hat geschlafen!!'};
    }

    roundIncrease(): void {
        if (this.currentState === 'RIP') return;
        this.hungerValue = Tamagotchi.limit(this.hungerValue - this.hungerPerRound);
        this.energyValue = Tamagotchi.limit(this.energyValue - 5);
        this.moodValue = Tamagotchi.limit(this.moodValue - 5);
    }

    saveFile(): ISaveData {
        return {
            name: this.name,
            hunger: this.hungerValue,
            mood: this.moodValue,
            energy: this.energyValue,
        };
    }
}