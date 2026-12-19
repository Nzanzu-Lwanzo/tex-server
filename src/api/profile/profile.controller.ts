import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { RawHeaders } from 'src/lib/decorators/raw-headers.decorator';

@Controller('profile')
@UseGuards(DeviceGuard)
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(':id')
  async findOne(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Param('id') id: string,
  ) {
    const profile = await this.profileService.findOne(id, deviceID);
    if (!profile) throw new NotFoundException();
    return profile;
  }

  @Patch(':id')
  async update(
    @RawHeaders('X-Device-ID') deviceID: string,
    @Param('id') id: string,
    @Body() dto: UpdateProfileDto,
  ) {
    return await this.profileService.update(id, deviceID, dto);
  }
}
