"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding sports and games...');
    const sports = [
        // Physical Sports
        {
            name: 'Fútbol',
            type: 'PHYSICAL',
            formats: ['5v5', '7v7', '11v11'],
            levels: ['Amateur', 'Intermedio', 'Competitivo'],
        },
        {
            name: 'Tenis',
            type: 'PHYSICAL',
            formats: ['1v1 (Singles)', '2v2 (Dobles)'],
            levels: ['Principiante (NTRP 2.0-3.0)', 'Intermedio (NTRP 3.5-4.0)', 'Avanzado (NTRP 4.5+)'],
        },
        {
            name: 'Padel',
            type: 'PHYSICAL',
            formats: ['2v2'],
            levels: ['6ta', '5ta', '4ta', '3ra', '2da', '1ra'],
        },
        {
            name: 'Ping Pong',
            type: 'PHYSICAL',
            formats: ['1v1', '2v2'],
            levels: ['Casual', 'Club', 'Pro'],
        },
        {
            name: 'Basketball',
            type: 'PHYSICAL',
            formats: ['3x3', '5v5'],
            levels: ['Recreativo', 'Liga Local', 'Semi-Pro'],
        },
        // Esports
        {
            name: 'League of Legends',
            type: 'ESPORT',
            formats: ['5v5 (Summoners Rift)', '1v1 (Howling Abyss)'],
            levels: ['Iron-Silver', 'Gold-Plat', 'Emerald-Diamond', 'Master+'],
            platforms: ['PC'],
            regions: ['LAS', 'LAN', 'NA', 'EUW'],
        },
        {
            name: 'Valorant',
            type: 'ESPORT',
            formats: ['5v5'],
            levels: ['Iron-Silver', 'Gold-Plat', 'Diamond-Ascendant', 'Immortal+'],
            platforms: ['PC', 'Console'],
            regions: ['Santiago (LATAM)', 'Miami (NA)', 'Sao Paulo (BR)'],
        },
        {
            name: 'Counter-Strike 2',
            type: 'ESPORT',
            formats: ['5v5', '2v2 (Wingman)'],
            levels: ['Silver-Gold', 'MG-DMG', 'LE-Global', 'Faceit 1-5', 'Faceit 6-10'],
            platforms: ['PC'],
            regions: ['GC (Chile)', 'GC (Argentina)', 'Valve Official'],
        },
        {
            name: 'EA FC (FIFA)',
            type: 'ESPORT',
            formats: ['1v1', '2v2', '11v11 (Clubs)'],
            levels: ['Div 10-7', 'Div 6-3', 'Div 2-Elite'],
            platforms: ['PS5', 'Xbox Series X/S', 'PC'],
            regions: ['Global'],
        },
    ];
    for (const sport of sports) {
        const existing = await prisma.sportGame.findUnique({
            where: { name: sport.name },
        });
        if (!existing) {
            await prisma.sportGame.create({
                data: {
                    name: sport.name,
                    type: sport.type, // Type assertion for enum
                    formats: sport.formats,
                    levels: sport.levels,
                    platforms: sport.platforms || [],
                    regions: sport.regions || [],
                },
            });
            console.log(`Created: ${sport.name}`);
        }
        else {
            console.log(`Skipped (already exists): ${sport.name}`);
        }
    }
    console.log('Seeding completed.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
