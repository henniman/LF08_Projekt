import type { Tamagotchi } from "./tamagotchi.js";
import type { Food, Toy } from "./usables.js";

export type State = 'RIP' | 'SAUER' | 'MÜDI' | 'GESUND UND MUNTER'; 
export type ItemCategory = 'FOOD' | 'TOY'

export interface ITamagotchi {
    readonly hunger: number;
    readonly mood: number;
    readonly energy: number;
    readonly name: string;
    readonly hungerPerRound: number;
}

export interface ISaveData {
    name: string;
    hunger: number;
    mood: number;
    energy: number;
}

export interface IResult {
    success: boolean;
    message: string;
}

export interface IUsable {
    itemType: ItemCategory;
    consumedOnUse: boolean;
    name: string;
    value: number;

    use(tamagotchi: Tamagotchi): IResult;
}