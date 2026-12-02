import { BaseEntity, Prop, Schema } from '@alpha018/nestjs-redisom';

@Schema({ name: 'user', indexName: 'idx_user', dataStructure: 'JSON' })
export class UserEntity extends BaseEntity {
  // Unique device ID generated on the client and sent with each request.
  @Prop({ type: 'string' })
  id: string;

  @Prop({ type: 'string' })
  name: string;

  @Prop({ type: 'string', indexed: true })
  codename?: string;

  // Not needed to create a new user
  @Prop({ type: 'string' })
  socketId?: string;

  // Not needed to create a new user
  @Prop({ type: 'date' })
  lastConnected?: Date;

  @Prop({ type: 'boolean' })
  isConnected: boolean;
}
