import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class UserService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    }>;
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    } | null>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    }[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    }>;
    updateRefreshToken(userId: string, refreshToken: string | null): Promise<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    }>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        email: string;
        alias: string;
        password: string;
        timezone: string | null;
        location: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: import("@prisma/client").$Enums.UserRole;
        hashedRefreshToken: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
