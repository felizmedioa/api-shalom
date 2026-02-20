import { Controller, Get } from '@nestjs/common';
import { TokenService } from './token.service';

@Controller('token')
export class TokenController {

  tokenService: TokenService;
  constructor(tokensServices: TokenService) {
    this.tokenService = tokensServices;
  }

  @Get('/getToken')
  async getToken(): Promise<string> {
    const textUnfinded: string = await this.tokenService.getToken('https://pro.shalom.com.pe/login');
    return this.tokenService.findToken(textUnfinded);
  }

  @Get('/')
  index(): string {
    return 'obtenedor de datos';
  }
}
