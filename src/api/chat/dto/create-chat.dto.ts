import { IsArray, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateChatDto {
  @IsUUID(4, { each: true })
  @IsArray()
  @IsNotEmpty()
  ids: string[];

  @IsString()
  @IsNotEmpty()
  pubKey: string;
}
