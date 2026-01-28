import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { InfraModule } from './infra/infra.module'
import { AuthModule } from './api/auth/auth.module'
import { ApiModule } from './api/api.module'
import { MailModule } from './libs/mail/mail.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `.env`
		}),
		InfraModule,
		ApiModule,
		MailModule
	]
})
export class AppModule {}
