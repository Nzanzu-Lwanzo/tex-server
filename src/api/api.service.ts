import { Injectable } from '@nestjs/common';
import { StoreService } from 'src/services/store/store.service';

@Injectable()
export class ApiService {
  constructor(private readonly storeService: StoreService) {}

  async findAllConnectedUsers() {
    return await this.storeService.getConnectedUsers();
  }
}
