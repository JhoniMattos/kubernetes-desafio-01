import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Dados {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;
}
