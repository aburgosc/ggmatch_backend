-- CreateTable
CREATE TABLE "_SportGameToTeam" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_SportGameToTeam_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_SportGameToTeam_B_index" ON "_SportGameToTeam"("B");

-- AddForeignKey
ALTER TABLE "_SportGameToTeam" ADD CONSTRAINT "_SportGameToTeam_A_fkey" FOREIGN KEY ("A") REFERENCES "SportGame"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SportGameToTeam" ADD CONSTRAINT "_SportGameToTeam_B_fkey" FOREIGN KEY ("B") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;
