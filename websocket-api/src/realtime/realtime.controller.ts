import { Controller, Post, Body } from '@nestjs/common';
import { RealtimeGateway } from './realtime.gateway';

@Controller('realtime')
export class RealtimeController {
    constructor(private readonly gateway: RealtimeGateway) {}

    @Post('send')
    sendMessage(
        @Body() body: { channel: string; message: any }
    ) {
        const { channel, message } = body;

        console.log('HTTP recibido:', body);

        this.gateway.sendToChannel(channel, message);

        return { ok: true, channel };
    }
}
