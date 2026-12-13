export type State = 'RIP' | 'SAUER' | 'MÜDI' | 'GESUND UND MUNTER'; 
export type TamagotchiType = 'sueleymann' | 'henrik' | 'janfath';

export interface ITamagotchi {
    readonly hunger: number;
    readonly mood: number;
    readonly energy: number;

    feed(): Result;
    play(): Result;
    sleep(): Result;
}

export interface SaveData {
    name: string;
    hunger: number;
    mood: number;
    energy: number;
}

export interface Result {
    success: boolean;
    message: string;
}
