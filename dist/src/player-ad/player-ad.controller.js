"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerAdController = void 0;
const common_1 = require("@nestjs/common");
const player_ad_service_1 = require("./player-ad.service");
const create_player_ad_dto_1 = require("./dto/create-player-ad.dto");
const update_player_ad_dto_1 = require("./dto/update-player-ad.dto");
const passport_1 = require("@nestjs/passport");
let PlayerAdController = class PlayerAdController {
    playerAdService;
    constructor(playerAdService) {
        this.playerAdService = playerAdService;
    }
    create(createPlayerAdDto, req) {
        return this.playerAdService.create(createPlayerAdDto, req.user.id);
    }
    findAll(sportGameId) {
        return this.playerAdService.findAll(sportGameId);
    }
    findOne(id) {
        return this.playerAdService.findOne(id);
    }
    update(id, updatePlayerAdDto) {
        return this.playerAdService.update(id, updatePlayerAdDto);
    }
    remove(id, req) {
        return this.playerAdService.remove(id, req.user.id);
    }
};
exports.PlayerAdController = PlayerAdController;
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_player_ad_dto_1.CreatePlayerAdDto, Object]),
    __metadata("design:returntype", void 0)
], PlayerAdController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('sportGameId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PlayerAdController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PlayerAdController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_player_ad_dto_1.UpdatePlayerAdDto]),
    __metadata("design:returntype", void 0)
], PlayerAdController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PlayerAdController.prototype, "remove", null);
exports.PlayerAdController = PlayerAdController = __decorate([
    (0, common_1.Controller)('player-ad'),
    __metadata("design:paramtypes", [player_ad_service_1.PlayerAdService])
], PlayerAdController);
//# sourceMappingURL=player-ad.controller.js.map