/*
  Warnings:

  - You are about to drop the column `roomID` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the `Room` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserJoinRoom` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Message" DROP CONSTRAINT "Message_roomID_fkey";

-- DropForeignKey
ALTER TABLE "UserJoinRoom" DROP CONSTRAINT "UserJoinRoom_roomID_fkey";

-- DropForeignKey
ALTER TABLE "UserJoinRoom" DROP CONSTRAINT "UserJoinRoom_userID_fkey";

-- AlterTable
ALTER TABLE "Message" DROP COLUMN "roomID";

-- DropTable
DROP TABLE "Room";

-- DropTable
DROP TABLE "UserJoinRoom";
