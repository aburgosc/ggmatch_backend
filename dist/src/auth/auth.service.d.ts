import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { ConfigService } from '@nestjs/config';
export declare class AuthService {
    private userService;
    private jwtService;
    private configService;
    constructor(userService: UserService, jwtService: JwtService, configService: ConfigService);
    validateUser(email: string, pass: string): Promise<any>;
    getTokens(userId: string, email: string, alias: string, role: string): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
    updateRefreshToken(userId: string, refreshToken: string): Promise<void>;
    login(user: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
    register(createUserDto: CreateUserDto): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
    logout(userId: string): Promise<{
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
    refreshTokens(userId: string, refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
}
