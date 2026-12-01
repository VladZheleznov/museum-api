import { ExhibitCollection } from 'src/common/enums/exhibit.enum';
import { ExhibitionLocation } from 'src/common/enums/exhibition-location.enum';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('exhibits')
export class Exhibit {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  description!: string;

  @Column({ nullable: true })
  author!: string | null;

  @Column({ type: 'enum', enum: ExhibitCollection })
  collection!: ExhibitCollection;

  @Column({ type: 'enum', enum: ExhibitionLocation })
  location!: ExhibitionLocation;

  @Column()
  imageUrl!: string;

  @Column({ type: 'date' })
  dateCreated!: string;
}
