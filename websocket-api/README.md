
# **WebSocket 10%**

```md
# WebSocket + HTTP Bridge (Actividad 10%)

Este proyecto implementa un flujo básico donde un mensaje enviado por un **endpoint HTTP** es reenviado a través de un **WebSocket**, permitiendo comunicación en tiempo real entre dos usuarios.

**Flujo solicitado:**

```

UserA → HTTP → Backend → WebSocket → UserB

```

El objetivo es demostrar cómo un backend puede recibir un mensaje y publicarlo inmediatamente a todos los clientes conectados por WebSocket.

---

## Tecnologías utilizadas
- **NestJS**  
- **Socket.io (WebSockets)**  
- **TypeScript**

---

## Estructura principal

```

src/
├─ app.module.ts
├─ main.ts
└─ realtime/
├─ realtime.module.ts
├─ realtime.gateway.ts   ← Emite mensajes por WebSocket
└─ realtime.controller.ts ← Recibe mensajes por HTTP

````

Todas las funcionalidades necesarias para la actividad se encuentran en el módulo `realtime/`.

---

# WebSocket Gateway

El gateway es responsable de:
- aceptar conexiones WebSocket
- escuchar eventos
- reenviar mensajes a los canales correspondientes

**Archivo:** `src/realtime/realtime.gateway.ts`

```ts
@WebSocketGateway({
  cors: { origin: '*' },
})
export class RealtimeGateway {
  @WebSocketServer()
  server: Server;

  sendToChannel(channel: string, message: any) {
    console.log(`→ Emitting to ${channel}:`, message);
    this.server.emit(channel, message);
  }

  @SubscribeMessage('ping')
  handlePing(@MessageBody() data: any) {
    return { event: 'pong', data };
  }
}
````

---

# Endpoint HTTP

El endpoint `/realtime/send` recibe un mensaje por POST y lo reenvía al Gateway.

**Archivo:** `src/realtime/realtime.controller.ts`

```ts
@Controller('realtime')
export class RealtimeController {
  constructor(private readonly gateway: RealtimeGateway) {}

  @Post('send')
  sendMessage(@Body() body: { channel: string; message: any }) {
    const { channel, message } = body;

    this.gateway.sendToChannel(channel, message);

    return { ok: true, channel };
  }
}
```

---

# ¿Cómo probarlo?

## 1. Ejecutar el servidor

```bash
npm install
npm run start:dev
```

El backend estará disponible en:

```
http://localhost:3000
```

---

## 2. Conectar un cliente WebSocket

Abrir cualquier pestaña del navegador → F12 → Consola:

```js
let script = document.createElement('script');
script.src = "https://cdn.socket.io/4.7.2/socket.io.min.js";
document.head.appendChild(script);
```

Después:

```js
const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("WS conectado:", socket.id);
});

socket.on("chat", msg => {
  console.log("Mensaje recibido:", msg);
});
```

---

## 3. Enviar un mensaje por HTTP

POST a:

```
http://localhost:3000/realtime/send
```

Body (JSON):

```json
{
  "channel": "chat",
  "message": "Hola desde HTTP → WebSocket"
}
```

---

## Resultado esperado

En la consola del navegador aparecerá:

```
WS conectado: <socket-id>
Mensaje recibido: Hola desde HTTP → WebSocket
```

Esto demuestra exitosamente el flujo:

```
UserA (HTTP) → Backend → WebSocket → UserB
```

--- Imagenes del flujo del ejericico resuelto ---

### Solicitud enviada a traves de postman.
![Postman enviando solicitud](assets/postman_SS.png)

### recibiendo la respuesta esperada a traves de localhost:3000 consola del navegador.
![Recibiendo respuesta esperada](assets/respuesta_esperada.png)