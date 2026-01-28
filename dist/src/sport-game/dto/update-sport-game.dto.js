"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSportGameDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_sport_game_dto_1 = require("./create-sport-game.dto");
class UpdateSportGameDto extends (0, mapped_types_1.PartialType)(create_sport_game_dto_1.CreateSportGameDto) {
}
exports.UpdateSportGameDto = UpdateSportGameDto;
//# sourceMappingURL=update-sport-game.dto.js.map