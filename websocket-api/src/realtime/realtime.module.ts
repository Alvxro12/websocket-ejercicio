import { Module } from '@nestjs/common';
import { RealtimeGateway } from './realtime.gateway';
import { RealtimeController } from './realtime.controller';

@Module({
  providers: [RealtimeGateway],
  controllers: [RealtimeController],
})
export class RealtimeModule {}
