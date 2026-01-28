import { IsString, IsNotEmpty, IsUUID, IsOptional, IsUrl } from 'class-validator';

export class CreateResultDto {
    @IsUUID()
    @IsNotEmpty()
    matchId: string;

    @IsUUID()
    @IsNotEmpty()
    reporterTeamId: string;

    @IsString()
    @IsNotEmpty()
    score: string;

    @IsUrl()
    @IsOptional()
    evidenceUrl?: string;
}
