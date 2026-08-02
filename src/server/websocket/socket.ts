import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

export class WebSocketManager {
  private static io: SocketIOServer | null = null;

  public static initialize(server: HttpServer): SocketIOServer {
    if (!this.io) {
      this.io = new SocketIOServer(server, {
        cors: {
          origin: '*',
          methods: ['GET', 'POST'],
        },
      });

      this.io.on('connection', (socket) => {
        console.log(`[WebSocket] Client connected: ${socket.id}`);

        socket.on('join_venture', (ventureId: string) => {
          socket.join(`venture_${ventureId}`);
          console.log(`[WebSocket] Client ${socket.id} joined venture_${ventureId}`);
        });

        socket.on('disconnect', () => {
          console.log(`[WebSocket] Client disconnected: ${socket.id}`);
        });
      });
    }
    return this.io;
  }

  public static getIO(): SocketIOServer | null {
    return this.io;
  }

  public static emitToVenture(ventureId: string, event: string, data: any) {
    if (this.io) {
      this.io.to(`venture_${ventureId}`).emit(event, data);
    }
  }
}
