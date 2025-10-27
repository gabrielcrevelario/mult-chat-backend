import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsResponse,
} from '@nestjs/websockets';
import { from, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Server, Socket } from 'socket.io';
@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventGateway {
  @WebSocketServer()
  server: Server;
  private users = new Map<string, string>();
  @SubscribeMessage('events')
  handleEvent(
    @MessageBody() data: any,
    @ConnectedSocket() socket: Socket,
  ): any {
    const text = (data?.text || '').trim();
    if (!text) return;
    const from = this.users.get(socket.id) || 'Anônimo';
    for (const r of socket.rooms) {
      if (r !== socket.id)
        socket.broadcast.to(r).emit('events', { from, text });
    }
  }
  @SubscribeMessage('join')
  loginHandler(
    @MessageBody() data: { name: string; room: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const { name, room } = data;
    this.users.set(socket.id, name);
    socket.join(room);
    this.server.emit(`System => ${name}`);
    this.createUsers(room);
    socket.on('disconnect', () => {
      const who = this.users.get(socket.id) || 'Usuário';
      this.users.delete(socket.id);
      this.server.to(room).emit('system', `👋 ${who} saiu`);
      this.createUsers(room);
    });
  }
  createUsers(room: string) {
    const roomSet =
      this.server.sockets.adapter.rooms.get(room) || new Set<string>();
    const names = Array.from(roomSet).map(
      (sid) => this.users.get(sid) || 'Anônimo',
    );
      this.server.to(room).emit('users', names);
  }
}
