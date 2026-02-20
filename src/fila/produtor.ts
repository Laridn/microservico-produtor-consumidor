import * as readline from 'readline/promises';
import { conectar, FILA } from '../messageBroker';

async function main() {
  const canal = await conectar();

  await canal.assertQueue(FILA, { durable: true });

  const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(
    `Produtor da fila "${FILA}" iniciado. Digite "sair" para encerrar.\n`,
  );

  while (true) {
    const mensagem = await read.question('Qual a mensagem? ');
    if (mensagem.toLowerCase() === 'sair') process.exit(0);

    canal.sendToQueue(FILA, Buffer.from(mensagem), { persistent: true });
    console.log(`Mensagem enviada para a fila "${FILA}"\n`);
  }
}

main().catch(console.error);
