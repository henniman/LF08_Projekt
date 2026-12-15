import { readFile, rm, writeFile } from 'node:fs/promises';
import { Tamagotchi } from './tamagotchi.js';
import { Sueleymann, Henrik, JanFath } from './subclasses.js';
import type { ISaveData } from './types.js';

const SAVE_FILE = 'savegame.json'

export function createTamagotchi(name: string, hunger?: number, mood?: number, energy?: number): Tamagotchi {
    let tamagotchiCreation: Tamagotchi = new Sueleymann(name, hunger, mood, energy);
    if (name === 'Henrik') tamagotchiCreation = new Henrik(name, hunger, mood, energy);
    if (name === 'Jan') tamagotchiCreation = new JanFath(name, hunger, mood, energy);

    return tamagotchiCreation
}

export async function saveGame(tamagotchi: Tamagotchi): Promise<void> {
    await writeFile(SAVE_FILE, JSON.stringify(tamagotchi.saveFile(), null, 2), 'utf-8');
}

export async function loadGame(): Promise<Tamagotchi | null> {
    try {
        const data = JSON.parse(await readFile(SAVE_FILE, 'utf-8')) as ISaveData;
        return createTamagotchi(data.name, data.hunger, data.mood, data.energy);
    } catch {
        return null;
    }
}

export async function deleteSaveFile() {
    await rm(SAVE_FILE, { force: true });
}