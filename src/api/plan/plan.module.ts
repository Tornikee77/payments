import { Module } from '@nestjs/common'
import { PrismaModule } from 'src/infra/prisma/prisma.module'

import { PlanService } from './plan.service'
import { PlanController } from './plan.controller'

@Module({
	imports: [PrismaModule],
	controllers: [PlanController],
	providers: [PlanService]
})
export class PlanModule {}
