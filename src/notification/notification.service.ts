import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationService {
    private readonly logger = new Logger(NotificationService.name);

    async sendEmail(to: string, subject: string, body: string) {
        // In a real scenario, use Nodemailer, Resend, or similar
        // For Phase 1 (MVP), we log to console
        this.logger.log(`[EMAIL SIMULATION] To: ${to} | Subject: ${subject}`);
        this.logger.log(`[BODY]: ${body}`);
        return true;
    }

    async notifyChallengeSent(toEmail: string, challengerTeamName: string, sportName: string) {
        const subject = `¡Desafío Nuevo! - Juega Alzatuvoz`;
        const body = `Hola! Tu equipo recibió un nuevo desafío de ${challengerTeamName} para jugar ${sportName}. \n\nInicia sesión para aceptar o rechazar.`;
        return this.sendEmail(toEmail, subject, body);
    }

    async notifyChallengeAccepted(toEmail: string, acceptingTeamName: string, sportName: string) {
        const subject = `¡Desafío Aceptado! - Juega Alzatuvoz`;
        const body = `Buenas noticias! ${acceptingTeamName} aceptó tu desafío de ${sportName}. \n\nEl encuentro ya está programado en tu perfil.`;
        return this.sendEmail(toEmail, subject, body);
    }

    async notifyScoreReported(toEmail: string, opponentTeamName: string, score: string) {
        const subject = `Resultado Reportado - Juega Alzatuvoz`;
        const body = `${opponentTeamName} ha reportado un score de ${score}. \n\nPor favor, ingresa a la plataforma para confirmar el resultado o iniciar una disputa.`;
        return this.sendEmail(toEmail, subject, body);
    }
}
