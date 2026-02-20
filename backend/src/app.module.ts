import { Module } from '@nestjs/common';
import { LoginModule } from './login/login.module';
import { TokenModule } from './token/token.module';
@Module({
  imports: [LoginModule, TokenModule],
})
export class AppModule {}
