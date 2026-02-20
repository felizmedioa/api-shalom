import { Controller, Get } from '@nestjs/common';

@Controller('token')
export class TokenController {
  @Get('/token')
  getToken(): string {
    return 'Token';
  }

  @Get('/')
  index(): string {
    return 'obtenedor de datos';
  }
}
