-- CreateTable
CREATE TABLE "TeamSportStats" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "sportGameId" TEXT NOT NULL,
    "points" INTEGER NOT NULL DEFAULT 0,
    "wins" INTEGER NOT NULL DEFAULT 0,
    "losses" INTEGER NOT NULL DEFAULT 0,
    "draws" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "TeamSportStats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeamSportStats_teamId_sportGameId_key" ON "TeamSportStats"("teamId", "sportGameId");

-- AddForeignKey
ALTER TABLE "TeamSportStats" ADD CONSTRAINT "TeamSportStats_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamSportStats" ADD CONSTRAINT "TeamSportStats_sportGameId_fkey" FOREIGN KEY ("sportGameId") REFERENCES "SportGame"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
