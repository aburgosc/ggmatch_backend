"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const email = process.argv[2];
    if (!email) {
        console.error('Usage: ts-node promote-admin.ts <email>');
        process.exit(1);
    }
    const user = await prisma.user.update({
        where: { email },
        data: { role: client_1.UserRole.ADMIN },
    });
    console.log(`User ${user.email} promoted to ADMIN`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=promote-admin.js.map