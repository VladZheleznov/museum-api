import { Ticket } from 'src/modules/tickets/entities/ticket.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('reviews')
@Check('"rating" >= 1 AND "rating" <= 5')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  rating!: number;

  @Column()
  comment!: string;

  @Column({ type: 'timestamptz' })
  createdAt!: Date;

  // @ManyToOne(() => User, (user) => user.reviews, { onDelete: 'CASCADE' })
  // user!: User;

  // @OneToOne(() => Ticket, (ticket) => ticket.review, { onDelete: 'CASCADE' })
  // @JoinColumn()
  // ticket!: Ticket;
}
