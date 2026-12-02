import { BaseEntity, Prop, Schema } from '@alpha018/nestjs-redisom';

@Schema({ name: 'message', dataStructure: 'JSON' })
export class MessageEntity extends BaseEntity {
  @Prop({ type: 'string' })
  id: string;

  @Prop({ type: 'text', indexed: true })
  text: string;

  @Prop({ type: 'date', sortable: true })
  createdAt: Date;

  @Prop({ type: 'string' })
  sendeeID: string;

  @Prop({ type: 'string' })
  senderID: string;
}
