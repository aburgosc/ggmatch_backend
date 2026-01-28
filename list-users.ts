import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient();

async function main() {
    const users = await prisma.user.findMany();
    console.log('USERS_LIST_START');
    console.log(JSON.stringify(users.map(u => ({ email: u.email, alias: u.alias, role: u.role })), null, 2));
    console.log('USERS_LIST_END');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
