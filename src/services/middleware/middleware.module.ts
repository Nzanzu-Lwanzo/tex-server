import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { RequestMiddleware } from './request.middleware';
import { FileloggerModule } from '../filelogger/filelogger.module';

@Module({
  exports: [RequestMiddleware],
  providers: [RequestMiddleware],
  imports: [FileloggerModule],
})
export class MiddlewareModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestMiddleware).forRoutes('*');
  }
}
