import { conectar, TOPICO } from '../messageBroker';

async function main() {
  const canal = await conectar();

  await canal.assertExchange(TOPICO, 'topic', { durable: false });
  const fila = await canal.assertQueue('', { exclusive: true });

  const padrao = process.argv[2] ?? '#';

  await canal.bindQueue(fila.queue, TOPICO, padrao);

  console.log(`Consumidor do tópico "${TOPICO}" ligado!`);
  console.log(`Fila exclusiva: ${fila.queue}`);
  console.log(`Padrão (binding key): ${padrao}\n`);

  await canal.consume(
    fila.queue,
    msg => {
      if (!msg) return;

      const routingKey = msg.fields.routingKey;
      const conteudo = msg.content.toString();

      console.log(`Evento recebido [${routingKey}]: ${conteudo}`);
    },
    { noAck: true },
  );
}

main().catch(console.error);
