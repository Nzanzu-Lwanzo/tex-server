-- AlterTable
ALTER TABLE "chats" ADD COLUMN     "key" JSONB,
ADD COLUMN     "keyAuthorID" TEXT;

-- AddForeignKey
ALTER TABLE "chats" ADD CONSTRAINT "chats_keyAuthorID_fkey" FOREIGN KEY ("keyAuthorID") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
