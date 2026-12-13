import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SensorModule } from './sensor/sensor.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [SensorModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}