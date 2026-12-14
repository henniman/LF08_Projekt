export type State = 'RIP' | 'SAUER' | 'MÜDI' | 'GESUND UND MUNTER'; 
export type TamagotchiType = 'sueleymann' | 'henrik' | 'janfath';

export interface ITamagotchi {
    readonly hunger: number;
    readonly mood: number;
    readonly energy: number;

    feed(): IResult;
    play(): IResult;
    sleep(): IResult;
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
