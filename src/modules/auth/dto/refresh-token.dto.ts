import { ApiProperty } from '@nestjs/swagger';
import { IsJWT } from 'class-validator';

export class RefreshTokenDto {
  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3NmI5NzczZS02NDM1LTQ3MDctYjg2NC0yYzAzNzZiNGQ4NDAiLCJlbWFpbCI6ImtyaXNAeWFuZGV4LmNvbSIsInJvbGUiOiJWaXNpdG9yIiwiaWF0IjoxNzk2NjAyNjQ1LCJleHAiOjE3OTcyMDc0NDV9.L1h1WdRMsLxJlsUvp7pWLlAQqdYxEu4-f4FQvIycFEY',
  })
  @IsJWT()
  refreshToken!: string;
}
