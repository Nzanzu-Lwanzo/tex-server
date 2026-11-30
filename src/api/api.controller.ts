import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiService } from './api.service';
import { DeviceGuard } from 'src/lib/guards/device.guard';

@Controller('api')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @UseGuards(DeviceGuard)
  @Get('/connected')
  async findAllConnectedUsers() {
    return await this.apiService.findAllConnectedUsers();
  }
}
