import { ExhibitionLocation } from 'src/common/enums/exhibition-location.enum';
import { Ticket } from 'src/modules/tickets/entities/ticket.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('exhibitions')
export class Exhibition {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  description!: string;

  @Column({ type: 'enum', enum: ExhibitionLocation })
  location!: ExhibitionLocation;

  @Column()
  theme!: string;

  @Column({ type: 'date' })
  startDate!: string;

  @Column({ type: 'date', nullable: true })
  endDate!: string | null;

  // @OneToMany(() => Ticket, (ticket) => ticket.exhibition)
  // tickets!: Ticket[];
}
