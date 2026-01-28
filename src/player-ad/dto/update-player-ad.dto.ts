import { PartialType } from '@nestjs/mapped-types';
import { CreatePlayerAdDto } from './create-player-ad.dto';

export class UpdatePlayerAdDto extends PartialType(CreatePlayerAdDto) {}
