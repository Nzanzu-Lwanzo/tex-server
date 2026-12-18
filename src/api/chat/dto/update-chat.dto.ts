import { PickType } from '@nestjs/mapped-types';
import { CreateChatDto } from './create-chat.dto';
import { IsNotEmpty, IsObject } from 'class-validator';

export class UpdateChatDto extends PickType(CreateChatDto, ['pubKey']) {}
export class StoreChatKeyDto {
  @IsObject()
  @IsNotEmpty()
  key: object;
}
