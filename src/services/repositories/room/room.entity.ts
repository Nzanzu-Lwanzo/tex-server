import { BaseEntity, Prop, Schema } from '@alpha018/nestjs-redisom';

@Schema({ name: 'room', dataStructure: 'JSON' })
export class RoomEntity extends BaseEntity {
  @Prop({ type: 'string' })
  id?: string;

  @Prop({ type: 'string' })
  name: string;

  @Prop({ type: 'string[]' })
  messages: string[];

  @Prop({ type: 'string[]' })
  users: string[];

  @Prop({ type: 'date' })
  createdAt: Date;
}
