import { Body, Controller, Get, Post } from '@nestjs/common';
import { IntegrationService } from './integration.service';

@Controller()
export class IntegrationController {
  constructor(private readonly service: IntegrationService) {}

  @Get('status')
  async status() {
    return this.service.checkConnection();
  }

  @Post('dados')
  async criar(@Body() body: { name: string }) {
    return this.service.insertData(body.name);
  }
}
