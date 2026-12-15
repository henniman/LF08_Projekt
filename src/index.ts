import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline/promises';
import type { Tamagotchi } from './tamagotchi.js';
import { createTamagotchi, deleteSaveFile, loadGame, saveGame } from './storage.js';
import type { IResult, ItemCategory, IUsable } from './types.js';
import { JanFath } from './subclasses.js';
import { Food, Toy } from './usables.js';

const READ_LINE = createInterface({input: stdin, output: stdout});

let pizza = new Food('Pizza', 15);
let kaka = new Food('Kaka', -7);

let klingelDings = new Toy('Klingel Ding', 4);
let playstation5 = new Toy('Playstation 5', 15)

const INVENTORY: IUsable[] = [pizza, kaka, klingelDings, playstation5]

// Der folgende Inhalt wurde von KI generiert
function bar(value: number): string {
    const filled = Math.round(value / 10);
    return '█'.repeat(filled) + '░'.repeat(10 - filled) + ` ${value}`;
}

function showStatus(tamagotchi: Tamagotchi): void {
    console.log(`\n=== ${tamagotchi.name} (${tamagotchi.currentState}) ===\n`);
    if (tamagotchi instanceof JanFath) console.log(`${tamagotchi.question()}\n`);
    console.log(`Hunger:  ${bar(tamagotchi.hunger)}`);
    console.log(`Laune:   ${bar(tamagotchi.mood)}`);
    console.log(`Energie: ${bar(tamagotchi.energy)}`);
    console.log('\n[1] Füttern  [2] Spielen  [3] Schlafen  [0] Speichern & Beenden \n');
}

async function chooseYourFighter(): Promise<Tamagotchi> {
    console.log('CHOOSE YOUR FIGHTER! [1] Süleyman  [2] Henrik  [3] Jan');
    const CHOICE = (await READ_LINE.question('> ')).trim()
    if (CHOICE === '1') return createTamagotchi('Süleyman');
    if (CHOICE === '2') return createTamagotchi('Henrik');
    if (CHOICE === '3') return createTamagotchi('Jan');
    console.log('Ungültige Auswahl');
    return chooseYourFighter();
}

async function main(): Promise<void> {
    const TAMAGOTCHI = (await loadGame()) ?? (await chooseYourFighter());

    while (TAMAGOTCHI.currentState !== 'RIP') {
        showStatus(TAMAGOTCHI);
        const choice = (await READ_LINE.question('> ')).trim();

        let result: IResult;
        if (choice === '1') {
            console.log('Wähle eine Nahrung:');
            const foods = INVENTORY.filter((item): item is Food => item.itemType === 'FOOD');
            foods.forEach((food, index) => {
                console.log(`[${index + 1}] ${food.name}`);
            });
            const foodChoice = (await READ_LINE.question('> ')).trim();
            const foodIndex = Number(foodChoice) - 1;
            const selectedFood = foods[foodIndex] ?? foods.find((food) => food.name === foodChoice);
            if (selectedFood) {
                result = TAMAGOTCHI.feed(selectedFood);
            } else {
                console.log('Ungültige Auswahl.');
                continue;
            }
        }
        else if (choice === '2') {
            console.log('Wähle ein Spielzeug:');
            const toys = INVENTORY.filter((item): item is Toy => item.itemType === 'TOY');
            toys.forEach((toy, index) => {
                console.log(`[${index + 1}] ${toy.name}`);
            });
            const toyChoice = (await READ_LINE.question('> ')).trim();
            const toyIndex = Number(toyChoice) - 1;
            const selectedToy = toys[toyIndex] ?? toys.find((toy) => toy.name === toyChoice);
            if (selectedToy) {
                result = TAMAGOTCHI.play(selectedToy);
            } else {
                console.log('Ungültige Auswahl.');
                continue;
            }
        }
        else if (choice === '3') result = TAMAGOTCHI.sleep();
        else if (choice === '0') {
            await saveGame(TAMAGOTCHI);
            console.log('Gespeichert. Bis bald!');
            READ_LINE.close();
            return;
        } else {
            console.log('Ungültige Eingabe.');
            continue;
        }

        console.log(result.message);
        if (result.success) TAMAGOTCHI.roundIncrease();
    }

    console.log(`\n${TAMAGOTCHI.name} ist leider gestorben. RIP.\n`);
    await deleteSaveFile();
    READ_LINE.close();
}

await main();