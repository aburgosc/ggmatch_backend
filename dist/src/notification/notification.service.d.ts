export declare class NotificationService {
    private readonly logger;
    sendEmail(to: string, subject: string, body: string): Promise<boolean>;
    notifyChallengeSent(toEmail: string, challengerTeamName: string, sportName: string): Promise<boolean>;
    notifyChallengeAccepted(toEmail: string, acceptingTeamName: string, sportName: string): Promise<boolean>;
    notifyScoreReported(toEmail: string, opponentTeamName: string, score: string): Promise<boolean>;
}
