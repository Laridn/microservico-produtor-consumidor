import { conectar, FILA } from '../messageBroker';

async function main() {
  const canal = await conectar();

  await canal.assertQueue(FILA, { durable: true });

  console.log(`Escutando mensagens na fila "${FILA}"...`);

  await canal.consume(
    FILA,
    msg => {
      if (!msg) return;

      const conteudo = msg.content.toString();
      console.log(`Mensagem recebida: ${conteudo}`);

      canal.ack(msg);
    },
    { noAck: false },
  );
}

main().catch(console.error);
