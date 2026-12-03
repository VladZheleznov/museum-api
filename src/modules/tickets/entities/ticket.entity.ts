import { TicketStatus, TicketType } from 'src/common/enums/ticket.enum';
import { Exhibition } from 'src/modules/exhibitions/entities/exhibition.entity';
import { Review } from 'src/modules/reviews/entities/review.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'date' })
  visitDate!: string;

  @Column({ type: 'enum', enum: TicketType })
  type!: TicketType;

  @Column({ type: 'enum', enum: TicketStatus })
  status!: TicketStatus;

  // @ManyToOne(() => User, (user) => user.tickets, { onDelete: 'CASCADE' })
  // user!: User;

  // @ManyToOne(() => Exhibition, (exhibition) => exhibition.tickets, {
  //   nullable: true,
  //   onDelete: 'SET NULL',
  // })
  // exhibition!: Exhibition | null;

  @OneToOne(() => Review, (review) => review.ticket)
  review!: Review | null;
}
