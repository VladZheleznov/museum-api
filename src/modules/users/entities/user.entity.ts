import { UserRole } from 'src/common/enums/user-role.enum';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Ticket } from 'src/modules/tickets/entities/ticket.entity';
import { Review } from 'src/modules/reviews/entities/review.entity';
import { RefreshToken } from 'src/modules/auth/entities/refresh-token.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  username!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ select: false })
  passwordHash!: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.VISITOR })
  role!: UserRole;

  // @OneToMany(() => Ticket, (ticket) => ticket.user)
  // tickets!: Ticket[];

  // @OneToMany(() => Review, (review) => review.user)
  // reviews!: Review[];

  @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user)
  refreshTokens!: RefreshToken[];
}
