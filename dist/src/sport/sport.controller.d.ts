import { SportService } from './sport.service';
import { CreateSportDto } from './dto/create-sport.dto';
import { UpdateSportDto } from './dto/update-sport.dto';
export declare class SportController {
    private readonly sportService;
    constructor(sportService: SportService);
    create(createSportDto: CreateSportDto): string;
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
    update(id: string, updateSportDto: UpdateSportDto): string;
    remove(id: string): string;
}
