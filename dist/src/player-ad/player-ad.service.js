"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerAdService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PlayerAdService = class PlayerAdService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(createPlayerAdDto, userId) {
        return this.prisma.playerAd.create({
            data: {
                ...createPlayerAdDto,
                userId,
            },
            include: {
                user: { select: { alias: true, id: true } },
                sportGame: true,
            }
        });
    }
    findAll(sportGameId) {
        const where = sportGameId ? { sportGameId } : {};
        return this.prisma.playerAd.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { alias: true, id: true } },
                sportGame: true,
            }
        });
    }
    findOne(id) {
        return this.prisma.playerAd.findUnique({
            where: { id },
            include: {
                user: { select: { alias: true, id: true } },
                sportGame: true,
            }
        });
    }
    update(id, updatePlayerAdDto) {
        return `This action updates a #${id} playerAd`;
    }
    async remove(id, userId) {
        const ad = await this.prisma.playerAd.findUnique({ where: { id } });
        if (!ad)
            throw new common_1.NotFoundException('Anuncio no encontrado');
        if (ad.userId !== userId)
            throw new common_1.ForbiddenException('No tienes permiso');
        return this.prisma.playerAd.delete({ where: { id } });
    }
};
exports.PlayerAdService = PlayerAdService;
exports.PlayerAdService = PlayerAdService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PlayerAdService);
//# sourceMappingURL=player-ad.service.js.map