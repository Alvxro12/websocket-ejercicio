import { 
  WebSocketGateway, 
  WebSocketServer, 
  SubscribeMessage, 
  MessageBody 
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class RealtimeGateway {
  @WebSocketServer()
  server: Server;

  // método para enviar mensajes desde HTTP
  sendToChannel(channel: string, message: any) {
    console.log(`→ Emitting to ${channel}:`, message);
    this.server.emit(channel, message);
  }

  // opcional: mensajes desde WS del cliente
  @SubscribeMessage('ping')
  handlePing(@MessageBody() data: any) {
    console.log('Ping recibido:', data);
    return { event: 'pong', data };
  }
}
