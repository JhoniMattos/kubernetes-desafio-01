import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IntegrationController } from './integration.controller';
import { IntegrationService } from './integration.service';
import { Dados } from './dados.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dados])],
  controllers: [IntegrationController],
  providers: [IntegrationService],
})
export class IntegrationModule {}
