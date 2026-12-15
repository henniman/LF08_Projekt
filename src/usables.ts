import type { Tamagotchi } from "./tamagotchi.js";
import type { IResult, ItemCategory as ItemCategory, IUsable } from "./types.js";

export class Food implements IUsable {
    readonly itemType: ItemCategory;
    readonly consumedOnUse: boolean;
    name: string;
    value: number;

    constructor(name: string, value: number) {
        this.itemType = 'FOOD'
        this.consumedOnUse = true;
        this.name = name;
        this.value = value;
    }

    use(tamagotchi: Tamagotchi): IResult {
        return tamagotchi.feed(this);
    }
}

export class Toy implements IUsable {
    readonly itemType: ItemCategory;
    readonly consumedOnUse: boolean;
    name: string;
    value: number;

    constructor(name: string, value: number) {
        this.itemType = 'TOY'
        this.consumedOnUse = false;
        this.name = name;
        this.value = value;
    }

    use(tamagotchi: Tamagotchi): IResult {
        return tamagotchi.play(this);
    }
}