import { IsArray, IsNotEmpty, IsObject, IsUUID } from 'class-validator';

export class CreateChatDto {
  @IsUUID(4, { each: true })
  @IsArray()
  @IsNotEmpty()
  ids: string[];

  @IsNotEmpty()
  @IsObject()
  pubKey: object;
}
