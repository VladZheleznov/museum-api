import { ExhibitCollection, ExhibitLocation } from 'src/common/enums/exhibit.enum';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('exhibits')
export class Exhibit {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  description!: string;

  @Column({ type: 'varchar', nullable: true })
  author!: string | null;

  @Column({ type: 'enum', enum: ExhibitCollection })
  collection!: ExhibitCollection;

  @Column({ type: 'enum', enum: ExhibitLocation })
  location!: ExhibitLocation;

  @Column()
  imageUrl!: string;

  @Column({ type: 'date' })
  dateCreated!: string;
}
