import { IsString, MinLength, IsOptional } from 'class-validator';

export class CreateTeamDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsString()
    @MinLength(2)
    tag: string;

    @IsString()
    region?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    country?: string;

    @IsOptional()
    @IsString()
    state?: string; // region

    @IsOptional()
    @IsString()
    city?: string;

    @IsOptional()
    @IsString()
    website?: string;
}
