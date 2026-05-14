import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TransformInterceptor } from './common/interceptors/transform.interceptor.ts';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // เรียกใช้ Standard Response ทั่วทั้งระบบ
  app.useGlobalInterceptors(new TransformInterceptor());

  await app.listen(3000);
  console.log(`Application is running on: http://localhost:3000`);
}
bootstrap();