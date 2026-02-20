import client, { Channel } from 'amqplib';
import dotenv from 'dotenv';

dotenv.config();

export const FILA = 'mensagens';
export const TOPICO = 'eventos';

export async function conectar(): Promise<Channel> {
  const username = process.env.AMQP_USERNAME ?? 'guest';
  const password = process.env.AMQP_PASSWORD ?? 'guest';
  const host = process.env.AMQP_HOST ?? 'localhost';
  const port = process.env.AMQP_PORT ?? '5672';

  const url = `amqp://${username}:${password}@${host}:${port}`;

  const connection = await client.connect(url);
  const channel = await connection.createChannel();

  process.on('SIGINT', async () => {
    try {
      await channel.close();
      await connection.close();
    } finally {
      process.exit(0);
    }
  });

  return channel;
}
