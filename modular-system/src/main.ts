// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response, NextFunction } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Logika Keamanan: Mengaktifkan CORS untuk menerima request luar
  app.enableCors({
    origin: '*', // Pada tahap produksi, batasi ke domain web spesifik saja
    methods: 'GET, HEAD, PUT, PATCH, POST, DELETE',
    allowedHeaders: 'Content-Type, Authorization',
  });

  // Mencatat riwayat (network logs) panggilan API dari Web & Mobile
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(
      `[${new Date().toLocaleTimeString()}] ${req.method} ${req.url} - Origin: ${req.headers.origin || 'Mobile/Emulator'}`,
    );
    next();
  });

  await app.listen(3000);
}
void bootstrap();