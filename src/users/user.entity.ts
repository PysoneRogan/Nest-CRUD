import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity() //Marks class as table
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column() //Marks fields as coloumns
  name: string;

  @Column()
  email: string;
}