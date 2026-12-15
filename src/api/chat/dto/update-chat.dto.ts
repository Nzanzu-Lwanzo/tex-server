import { PickType } from '@nestjs/mapped-types';
import { CreateChatDto } from './create-chat.dto';

export class UpdateChatDto extends PickType(CreateChatDto, ['pubKey']) {}
