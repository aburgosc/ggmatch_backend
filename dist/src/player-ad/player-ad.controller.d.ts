import { PlayerAdService } from './player-ad.service';
import { CreatePlayerAdDto } from './dto/create-player-ad.dto';
import { UpdatePlayerAdDto } from './dto/update-player-ad.dto';
export declare class PlayerAdController {
    private readonly playerAdService;
    constructor(playerAdService: PlayerAdService);
    create(createPlayerAdDto: CreatePlayerAdDto, req: any): import("@prisma/client").Prisma.Prisma__PlayerAdClient<{
        user: {
            id: string;
            alias: string;
        };
        sportGame: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: string | null;
        type: string;
        description: string | null;
        userId: string;
        sportGameId: string;
        rank: string | null;
        availability: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(sportGameId: string): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            id: string;
            alias: string;
        };
        sportGame: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: string | null;
        type: string;
        description: string | null;
        userId: string;
        sportGameId: string;
        rank: string | null;
        availability: string | null;
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__PlayerAdClient<({
        user: {
            id: string;
            alias: string;
        };
        sportGame: {
            id: string;
            name: string;
            type: import("@prisma/client").$Enums.SportType;
            formats: import("@prisma/client/runtime/client").JsonValue;
            levels: import("@prisma/client/runtime/client").JsonValue;
            platforms: import("@prisma/client/runtime/client").JsonValue | null;
            regions: import("@prisma/client/runtime/client").JsonValue | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: string | null;
        type: string;
        description: string | null;
        userId: string;
        sportGameId: string;
        rank: string | null;
        availability: string | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updatePlayerAdDto: UpdatePlayerAdDto): string;
    remove(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: string | null;
        type: string;
        description: string | null;
        userId: string;
        sportGameId: string;
        rank: string | null;
        availability: string | null;
    }>;
}
