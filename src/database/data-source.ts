import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { getBaseDbConfig } from 'src/config/database.config';

dotenv.config();

export default new DataSource({
  ...getBaseDbConfig(),
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
});
