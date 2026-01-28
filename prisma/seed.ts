import { PrismaClient, SportType } from '@prisma/client';
import * as dotenv from 'dotenv';
import { process } from 'node:process';

dotenv.config();

const prisma = new PrismaClient();

interface SportSeed {
    name: string;
    type: SportType;
    formats: string[];
    levels: string[];
    platforms?: string[];
    regions?: string[];
}

async function main() {
    console.log('--- STARTING NEW SEED V2 ---');
    console.log('Cleaning up physical sports...');
    await prisma.sportGame.deleteMany({
        where: { type: SportType.PHYSICAL }
    });

    const sports: SportSeed[] = [
        // Esports
        {
            name: 'League of Legends',
            type: SportType.ESPORT,
            formats: ['5v5 (Summoners Rift)', '1v1 (Howling Abyss)'],
            levels: ['Iron-Silver', 'Gold-Plat', 'Emerald-Diamond', 'Master+'],
            platforms: ['PC'],
            regions: ['LAS', 'LAN', 'NA', 'EUW'],
        },
        {
            name: 'Valorant',
            type: SportType.ESPORT,
            formats: ['5v5'],
            levels: ['Iron-Silver', 'Gold-Plat', 'Diamond-Ascendant', 'Immortal+'],
            platforms: ['PC', 'Console'],
            regions: ['Santiago (LATAM)', 'Miami (NA)', 'Sao Paulo (BR)'],
        },
        {
            name: 'Counter-Strike 2',
            type: SportType.ESPORT,
            formats: ['5v5', '2v2 (Wingman)'],
            levels: ['Silver-Gold', 'MG-DMG', 'LE-Global', 'Faceit 1-5', 'Faceit 6-10'],
            platforms: ['PC'],
            regions: ['GC (Chile)', 'GC (Argentina)', 'Valve Official'],
        },
        {
            name: 'EA FC (FIFA)',
            type: SportType.ESPORT,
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
                    type: sport.type,
                    formats: sport.formats,
                    levels: sport.levels,
                    platforms: sport.platforms || [],
                    regions: sport.regions || [],
                },
            });
            console.log(`Created: ${sport.name}`);
        } else {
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
