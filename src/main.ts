import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule);
  // app.useWebSocketAdapter(new IoAdapter(app));
  await app.listen(process.env.PORT || "4000")
  console.log(`Ruining in port ${process.env.PORT}`)
}
bootstrap();
