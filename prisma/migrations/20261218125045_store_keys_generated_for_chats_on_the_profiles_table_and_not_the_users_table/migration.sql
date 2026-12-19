-- DropForeignKey
ALTER TABLE "chats" DROP CONSTRAINT "chats_keyAuthorID_fkey";

-- AddForeignKey
ALTER TABLE "chats" ADD CONSTRAINT "chats_keyAuthorID_fkey" FOREIGN KEY ("keyAuthorID") REFERENCES "chat_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE;
