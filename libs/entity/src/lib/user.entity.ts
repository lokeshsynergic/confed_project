import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

//@Entity('users')
@Entity({ name: 'md_user', schema: 'public' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column()
  userid!: string;

  @Column()
  image!: string;

  @Column()
  mobile_no!: number;
}