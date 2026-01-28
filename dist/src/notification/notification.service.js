"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
let NotificationService = NotificationService_1 = class NotificationService {
    logger = new common_1.Logger(NotificationService_1.name);
    async sendEmail(to, subject, body) {
        this.logger.log(`[EMAIL SIMULATION] To: ${to} | Subject: ${subject}`);
        this.logger.log(`[BODY]: ${body}`);
        return true;
    }
    async notifyChallengeSent(toEmail, challengerTeamName, sportName) {
        const subject = `¡Desafío Nuevo! - Juega Alzatuvoz`;
        const body = `Hola! Tu equipo recibió un nuevo desafío de ${challengerTeamName} para jugar ${sportName}. \n\nInicia sesión para aceptar o rechazar.`;
        return this.sendEmail(toEmail, subject, body);
    }
    async notifyChallengeAccepted(toEmail, acceptingTeamName, sportName) {
        const subject = `¡Desafío Aceptado! - Juega Alzatuvoz`;
        const body = `Buenas noticias! ${acceptingTeamName} aceptó tu desafío de ${sportName}. \n\nEl encuentro ya está programado en tu perfil.`;
        return this.sendEmail(toEmail, subject, body);
    }
    async notifyScoreReported(toEmail, opponentTeamName, score) {
        const subject = `Resultado Reportado - Juega Alzatuvoz`;
        const body = `${opponentTeamName} ha reportado un score de ${score}. \n\nPor favor, ingresa a la plataforma para confirmar el resultado o iniciar una disputa.`;
        return this.sendEmail(toEmail, subject, body);
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)()
], NotificationService);
//# sourceMappingURL=notification.service.js.map