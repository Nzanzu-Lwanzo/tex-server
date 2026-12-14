import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseBoolPipe,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiService } from './api.service';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { RawHeaders } from 'src/lib/decorators/raw-headers.decorator';
import { WsException } from '@nestjs/websockets';
import { CreateRoomDto, RegisterDeviceDto } from './api.dtos';
import { UserRepository } from 'src/services/repositories/user/user.repository';
import { AppGateway } from 'src/app.gateway';

@Controller('api')
export class ApiController {
  constructor(
    private readonly apiService: ApiService,
    private readonly userRepository: UserRepository,
    private readonly appGateway: AppGateway,
  ) {}

  @UseGuards(DeviceGuard)
  @Get('/users')
  async findAllUsers(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Query('connected', new ParseBoolPipe({ optional: true }))
    connected?: boolean,
  ) {
    return await this.apiService.findAllUsers(deviceID, connected);
  }

  @UseGuards(DeviceGuard)
  @Get('/rooms')
  async findAllUserRooms(@RawHeaders('X-Device-ID') deviceID: string) {
    return await this.apiService.findAllUserRooms(deviceID);
  }

  @UseGuards(DeviceGuard)
  @Post('/room')
  async createRoom(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Body(ValidationPipe) dto: CreateRoomDto,
  ) {
    return await this.apiService.createRoom(deviceID, dto);
  }

  @UseGuards(DeviceGuard)
  @Get('/chat/:id/messages')
  async findRoomMessages(
    @Param('id', ParseUUIDPipe) roomID: string,
    @RawHeaders('X-Device-ID') senderID: string,
  ) {
    return await this.apiService.findRoomMessages(senderID, roomID);
  }

  @UseGuards(DeviceGuard)
  @Get('/device/:id')
  async findUser(@Param('id', ParseUUIDPipe) deviceID: string) {
    const user = await this.apiService.findUser(deviceID);
    if (!user) throw new WsException('User not found.');
    return user;
  }

  @Post('/register')
  async registerUser(@Body(ValidationPipe) dto: RegisterDeviceDto) {
    console.log(dto);
    return await this.apiService.registerUser(dto);
  }

  @UseGuards(DeviceGuard)
  @Delete('/unregister')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUser(@RawHeaders('X-Device-ID', ParseUUIDPipe) deviceID: string) {
    await this.apiService.unregisterAccount(deviceID);
    this.appGateway.handleDeviceDeleted(deviceID);
    return;
  }
}
