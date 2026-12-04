import { TicketStatus, TicketType } from 'src/common/enums/ticket.enum';
import { Exhibition } from 'src/modules/exhibitions/entities/exhibition.entity';
import { Review } from 'src/modules/reviews/entities/review.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UUID } from 'typeorm/driver/mongodb/bson.typings.js';

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'date' })
  visitDate!: string;

  @Column({ type: 'enum', enum: TicketType })
  type!: TicketType;

  @Column({ type: 'enum', enum: TicketStatus, default: TicketStatus.BOOKED })
  status!: TicketStatus;

  @ManyToOne(() => User, (user) => user.tickets, { onDelete: 'CASCADE' })
  user!: User;

  @Column({ nullable: true })
  exhibitionId!: string | null;

  @ManyToOne(() => Exhibition, (exhibition) => exhibition.tickets, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'exhibitionId' })
  exhibition!: Exhibition | null;

  // @OneToOne(() => Review, (review) => review.ticket)
  // review!: Review | null;
}
