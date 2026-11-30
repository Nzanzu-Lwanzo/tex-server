import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiService } from './api.service';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { RawHeaders } from 'src/lib/decorators/raw-headers.decorator';

@Controller('api')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @UseGuards(DeviceGuard)
  @Get('/connected')
  async findAllConnectedUsers(@RawHeaders('X-Device-ID') deviceID: string) {
    return await this.apiService.findAllConnectedUsers(deviceID);
  }
}
