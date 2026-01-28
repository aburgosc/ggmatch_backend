"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePlayerAdDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_player_ad_dto_1 = require("./create-player-ad.dto");
class UpdatePlayerAdDto extends (0, mapped_types_1.PartialType)(create_player_ad_dto_1.CreatePlayerAdDto) {
}
exports.UpdatePlayerAdDto = UpdatePlayerAdDto;
//# sourceMappingURL=update-player-ad.dto.js.map