# microservico-produtor-consumidor

Exemplo escrito em NodeJS de um produtor/consumidor utilizando o RabbitMQ.
O exemplo, desenvolvido baseado no repositório disponível durante a aula, utiliza o protocolo AMQP, que é implementado por outros message brokers.

- Fila (Queue / Work Queue): cada mensagem é entregue a um único consumidor
- Tópico (Exchange topic / Pub-Sub): cada mensagem pode ser entregue a todos os consumidores (dependendo do binding)

## Pré-requisitos

Antes de começar, verifique se você tem instalado:

- Node.js(recomendado 18+)
- npm
- Docker e Docker Compose (opcional, mas recomendado para subir o RabbitMQ rapidamente)

## Instalando dependências do projeto

Na raiz do projeto:
npm install

## Subindo o RabbitMQ (recomendado com Docker)

Na raiz do projeto:
docker compose up -d

## Painel do RabbitMQ

Abra no navegador - URL: http://localhost:15672

Usuário: guest
Senha: guest

## Para parar o RabbitMQ:

docker compose down

## Como executar (Fila e Tópico)

Fila - O que esperar?
Se você iniciar 2 consumidores, as mensagens enviadas pelo produtor serão divididas entre eles. Cada mensagem vai para apenas um consumidor.

Passo a passo

1. Abra um terminal e rode o consumidor:
   npm run fila:consumidor
2. Abra outro terminal e rode um segundo consumidor:
   npm run fila:consumidor
3. Abra um terceiro terminal e rode o produtor:
   npm run fila:produtor

Digite mensagens no produtor (ex.: a, b, c, d).
Você verá que as mensagens serão distribuídas entre os consumidores.

2. Tópico - O que esperar?

Cada consumidor cria uma fila exclusiva e se conecta a um exchange do tipo topic.

Um consumidor com padrão # recebe todos os eventos.

Um consumidor com padrão pedido. recebe apenas eventos do tipo pedido.algumaCoisa.

Passo a passo

1. Terminal 1 — consumidor que recebe tudo (#):
   npm run topico:consumidor -- "#"
2. Terminal 2 — consumidor que recebe apenas eventos pedido.\_:
   npm run topico:consumidor -- "pedido.\*"
3. Terminal 3 — produtor do tópico:
   npm run topico:produtor

Exemplo de uso no produtor:

- Routing key: pedido.criado
- Mensagem: Pedido 123 criado

Depois envie outro evento:

- Routing key: pagamento.aprovado
- Mensagem: Pagamento confirmado

Resultado esperado:

- O consumidor # recebe tudo
- O consumidor pedido. recebe somente pedido.criado
