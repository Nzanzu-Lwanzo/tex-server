import { PickType } from '@nestjs/mapped-types';
import { CreateChatDto } from 'src/api/chat/dto/create-chat.dto';

export class UpdateProfileDto extends PickType(CreateChatDto, ['pubKey']) {}
