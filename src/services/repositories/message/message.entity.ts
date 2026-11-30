import { BaseEntity, Prop, Schema } from '@alpha018/nestjs-redisom';

@Schema({ name: 'message' })
export class MessageEntity extends BaseEntity {
  @Prop({ type: 'string' })
  id: string;

  @Prop({ type: 'text' })
  text: string;

  @Prop({ type: 'date' })
  createdAt: Date;

  @Prop({ type: 'string' })
  senderID: string;

  @Prop({ type: 'string' })
  roomID: string;
}
