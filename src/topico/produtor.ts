import * as readline from 'readline/promises';
import { conectar, TOPICO } from '../messageBroker';

async function main() {
  const canal = await conectar();

  await canal.assertExchange(TOPICO, 'topic', { durable: false });

  const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(
    `Produtor do tópico "${TOPICO}" iniciado. Digite "sair" para encerrar.\n`,
  );
  console.log(
    `Dica: use routing keys tipo "pedido.criado", "pagamento.aprovado"\n`,
  );

  while (true) {
    const routingKey = await read.question('Routing key (ex: pedido.criado): ');
    if (routingKey.toLowerCase() === 'sair') process.exit(0);

    const mensagem = await read.question('Mensagem: ');
    if (mensagem.toLowerCase() === 'sair') process.exit(0);

    canal.publish(TOPICO, routingKey, Buffer.from(mensagem));
    console.log(`Evento publicado em "${TOPICO}" com key "${routingKey}"\n`);
  }
}

main().catch(console.error);
