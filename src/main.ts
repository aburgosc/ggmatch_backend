import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  /*
   * Enable validation pipe later when we have DTOs fully set up with class-validator
   * app.useGlobalPipes(new ValidationPipe());
   */
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
