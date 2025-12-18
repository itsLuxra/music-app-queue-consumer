const config = require('../utils/config');
const amqp = require('amqplib');
const MusicService = require('../src/musicService');
const MailSender = require('../src/mailSender');
const Listener = require('../src/listener');

const init = async () => {
  const musicService = new MusicService();
  const mailSender = new MailSender();
  const listener = new Listener(musicService, mailSender);

  const connection = await amqp.connect(config.rabbitmq.server);
  const channel = await connection.createChannel();
  await channel.assertQueue('export:playlist', {
    durable: true,
  });

  channel.consume('export:playlist', listener.listen, { noAck: true });
};

init();
