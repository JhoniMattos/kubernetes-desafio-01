import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dados } from './dados.entity';

@Injectable()
export class IntegrationService {
  constructor(
    @InjectRepository(Dados)
    private readonly dadosRepository: Repository<Dados>,
  ) {}

  async checkConnection(): Promise<string> {
    await this.dadosRepository.query('SELECT 1');
    return 'Conexão OK';
  }

  async insertData(nome: string) {
    const novo = this.dadosRepository.create({ nome });
    await this.dadosRepository.save(novo);
    return { message: 'Inserido com sucesso' };
  }
}
