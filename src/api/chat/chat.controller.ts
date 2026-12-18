import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ValidationPipe,
  UseGuards,
  ParseUUIDPipe,
  NotFoundException,
  Patch,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { RawHeaders } from 'src/lib/decorators/raw-headers.decorator';
import { StoreChatKeyDto, UpdateChatDto } from './dto/update-chat.dto';

@Controller('chat')
@UseGuards(DeviceGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async create(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Body(ValidationPipe) dto: CreateChatDto,
  ) {
    return await this.chatService.create(deviceID, dto);
  }

  @Get()
  async findAll(@RawHeaders('X-Device-ID') deviceID: string) {
    return await this.chatService.findAll(deviceID);
  }

  @Get('messages/:id')
  async findAllMessages(@Param('id', ParseUUIDPipe) id: string) {
    return await this.chatService.findAllMessages(id);
  }

  @Get(':id')
  async findOne(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Param('id') id: string,
  ) {
    const chat = await this.chatService.findOne(id, deviceID);
    if (!chat) throw new NotFoundException();
    return chat;
  }

  // Endpoint to be user by the other chat participant to send their public key
  @Patch(':cid/profile/:pid/join')
  async joinChat(
    @Param('cid', ParseUUIDPipe) chatID: string,
    @Param('pid', ParseUUIDPipe) profileID: string,
    @RawHeaders('X-Device-ID') deviceID: string,
    @Body(ValidationPipe) dto: UpdateChatDto,
  ) {
    return await this.chatService.joinChat(
      { chatID, profileID },
      deviceID,
      dto,
    );
  }

  @Patch(':id/key')
  async saveKey(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Body(ValidationPipe) dto: StoreChatKeyDto,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return await this.chatService.saveKey(id, deviceID, dto);
  }

  @Delete(':id')
  async remove(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Param('id') id: string,
  ) {
    return await this.chatService.remove(id, deviceID);
  }
}
