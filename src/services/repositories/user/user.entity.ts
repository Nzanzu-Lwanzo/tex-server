import { BaseEntity, Prop, Schema } from '@alpha018/nestjs-redisom';

@Schema({ name: 'user', indexName: 'idx_user' })
export class UserEntity extends BaseEntity {
  @Prop({ type: 'string' })
  id: string;

  @Prop({ type: 'string' })
  socketId: string;

  @Prop({ type: 'date' })
  lastConnected: string;
}
