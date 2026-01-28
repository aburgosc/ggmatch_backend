import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@alzatuvoz.cl';
    const alias = 'Admin';
    const password = await bcrypt.hash('admin-password-2026', 10);

    await prisma.user.upsert({
        where: { email },
        update: { role: UserRole.ADMIN },
        create: {
            email,
            alias,
            password,
            role: UserRole.ADMIN,
            updatedAt: new Date()
        }
    });

    console.log('Admin user ready: admin@alzatuvoz.cl / admin-password-2026');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
