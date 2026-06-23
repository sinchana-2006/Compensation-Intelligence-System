import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const parsedPort = process.env.PORT ? Number.parseInt(process.env.PORT, 10) : 3000;
  const port = Number.isFinite(parsedPort) ? parsedPort : 3000;
  await app.listen(port);
}
bootstrap();
