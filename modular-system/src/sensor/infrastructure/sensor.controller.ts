// src/sensor/infrastructure/sensor.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SensorService } from '../sensor.service';

@Controller('sensor')
@UseGuards(AuthGuard('jwt'))
export class SensorController {
  constructor(private readonly sensorService: SensorService) {}

  @Get('mobile/dashboard')
  getMobileView() {
    return this.sensorService.getSummaryForMobile();
  }

  @Get('web/analytics')
  getWebView() {
    return this.sensorService.getFullDetailsForWeb();
  }
}