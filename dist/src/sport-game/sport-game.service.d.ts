import { CreateSportGameDto } from './dto/create-sport-game.dto';
import { UpdateSportGameDto } from './dto/update-sport-game.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class SportGameService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createSportGameDto: CreateSportGameDto): string;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.SportType;
        formats: import("@prisma/client/runtime/client").JsonValue;
        levels: import("@prisma/client/runtime/client").JsonValue;
        platforms: import("@prisma/client/runtime/client").JsonValue | null;
        regions: import("@prisma/client/runtime/client").JsonValue | null;
    }[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__SportGameClient<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.SportType;
        formats: import("@prisma/client/runtime/client").JsonValue;
        levels: import("@prisma/client/runtime/client").JsonValue;
        platforms: import("@prisma/client/runtime/client").JsonValue | null;
        regions: import("@prisma/client/runtime/client").JsonValue | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateSportGameDto: UpdateSportGameDto): string;
    remove(id: string): string;
}
