import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { JwtStrategy } from 'src/common/strategies'
import { PrismaModule } from 'src/infra/prisma/prisma.module'

import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { getJwtConfig } from 'src/config'

@Module({
	imports: [
		PassportModule,
		PrismaModule,
		JwtModule.registerAsync({
			imports: [ConfigModule],
			// use the getJwtConfig function to configure JWT settings dynamically based on environment variables
			useFactory: getJwtConfig,
			inject: [ConfigService]
		})
	],
	controllers: [AuthController],
	providers: [AuthService, JwtStrategy]
})
export class AuthModule {}
