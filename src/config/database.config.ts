import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getBaseDbConfig = () => ({
  type: 'postgres' as const,
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME ?? 'museum_user',
  password: process.env.DB_PASSWORD ?? 'museum_password',
  database: process.env.DB_DATABASE ?? 'museum_db',
});

export default registerAs('database', (): TypeOrmModuleOptions => ({
  ...getBaseDbConfig(),
  autoLoadEntities: true,
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
}));
