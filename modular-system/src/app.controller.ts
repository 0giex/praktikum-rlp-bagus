// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('light-control/web')
  getLightControlWeb() {
    return {
      isOn: true,
      brightness: 80,
    };
  }

  @Get('light-control/mobile')
  getLightControlMobile() {
    return {
      isOn: true,
      brightness: 80,
    };
  }
}