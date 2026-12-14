import { IsArray, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class RegisterDeviceDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID(4)
  @IsNotEmpty()
  id: string;
}

export class CreateRoomDto {
  @IsArray()
  @IsUUID(4, { each: true })
  @IsNotEmpty()
  ids: string[];

  @IsString()
  @IsNotEmpty()
  public_key: string;
}
