import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GameService {
    constructor(private prisma: PrismaService) { }

    async startGame(userId: string) {
        // Create a new game session
        const session = await this.prisma.gameSession.create({
            data: {
                userId: userId || null,
                startedAt: new Date(),
            },
        });
        return { sessionId: session.id };
    }

    async submitScore(userId: string, sessionId: string, score: number) {
        const session = await this.prisma.gameSession.findUnique({
            where: { id: sessionId },
        });

        if (!session) {
            throw new BadRequestException('Sesión inválida');
        }

        if (session.used) {
            throw new BadRequestException('Esta sesión ya fue utilizada');
        }

        if (session.userId && session.userId !== userId) {
            throw new BadRequestException('La sesión no corresponde al usuario');
        }

        const now = new Date();
        const durationSeconds = (now.getTime() - session.startedAt.getTime()) / 1000;

        // Anti-cheat validation logic
        // Max theoretical: 2000 points per second (very generous buffer)
        // If score is 0, just allow it
        const maxPossibleScore = Math.ceil(durationSeconds * 2000) + 5000; // +5000 initial buffer

        if (score > maxPossibleScore) {
            console.warn(`[ANTI-CHEAT] User ${userId} flagged. Score: ${score}, Duration: ${durationSeconds}s. Max Possible: ${maxPossibleScore}`);
            // Mark session as used so they can't retry with it
            await this.prisma.gameSession.update({
                where: { id: sessionId },
                data: { used: true },
            });
            throw new BadRequestException('Puntuación anómala detectada. Resultado rechazado.');
        }

        // Save score
        await this.prisma.$transaction([
            this.prisma.aimHeroScore.create({
                data: {
                    userId,
                    score,
                },
            }),
            this.prisma.gameSession.update({
                where: { id: sessionId },
                data: { used: true },
            }),
        ]);

        return { success: true, message: 'Puntuación guardada' };
    }

    async getLeaderboard() {
        // Get top 10 scores
        return this.prisma.aimHeroScore.findMany({
            take: 10,
            orderBy: {
                score: 'desc',
            },
            include: {
                user: {
                    select: {
                        alias: true,
                        // Could add avatar here later
                    },
                },
            },
        });
    }

    async getMyBest(userId: string) {
        return this.prisma.aimHeroScore.findFirst({
            where: { userId },
            orderBy: { score: 'desc' },
        });
    }
}
