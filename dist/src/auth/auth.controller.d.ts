import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    login(body: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
    refresh(body: {
        userId: string;
        refreshToken: string;
    }): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            alias: string;
            role: string;
        };
    }>;
    logout(req: any): Promise<{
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
}
