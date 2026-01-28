import { Module } from '@nestjs/common';
import { YoomoneyService } from './yoomoney.service';
import { YoomoneyController } from './yoomoney.controller';

@Module({
  controllers: [YoomoneyController],
  providers: [YoomoneyService],
})
export class YoomoneyModule {}
