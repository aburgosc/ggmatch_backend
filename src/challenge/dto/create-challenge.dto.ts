import { IsString, IsOptional, IsNotEmpty, IsDateString, IsUUID } from 'class-validator';

export class CreateChallengeDto {
    @IsUUID()
    @IsNotEmpty()
    challengerTeamId: string;

    @IsUUID()
    @IsOptional()
    targetTeamId?: string;

    @IsUUID()
    @IsNotEmpty()
    sportGameId: string;

    @IsString()
    @IsNotEmpty()
    format: string;

    @IsString()
    @IsOptional()
    level?: string;

    @IsDateString()
    @IsOptional()
    scheduledDate?: string;

    @IsString()
    @IsOptional()
    location?: string;

    @IsString()
    @IsOptional()
    notes?: string;
}
