import AdvancedClient from '#lib/AdvancedClient';
import '@sapphire/plugin-logger/register';
import 'dotenv/config';

const client = new AdvancedClient<true>();

client.login().catch((error: Error) => {
  client.logger.error(`Ошибка при попытке подключения бота:\n${error.stack}`);
  process.exit(1);
});

process.on('unhandledRejection', (error: Error) => {
  client.logger.error(`unhandledRejection: ${error.stack}`);
  process.exit(1);
});

process.on('uncaughtException', error => {
  client.logger.error(`uncaughtException: ${error.stack}`);
  process.exit(1);
});

export { client };
