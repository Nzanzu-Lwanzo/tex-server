import { PickType } from '@nestjs/mapped-types';
import { CreateChatDto } from './create-chat.dto';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class UpdateChatDto extends PickType(CreateChatDto, ['pubKey']) {}
export class StoreChatKeyDto {
  @IsString()
  @IsNotEmpty()
  key: string;

  @IsUUID(4)
  @IsNotEmpty()
  profileID: string;
}
