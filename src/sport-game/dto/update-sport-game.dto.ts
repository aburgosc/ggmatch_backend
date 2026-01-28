import { PartialType } from '@nestjs/mapped-types';
import { CreateSportGameDto } from './create-sport-game.dto';

export class UpdateSportGameDto extends PartialType(CreateSportGameDto) {}
