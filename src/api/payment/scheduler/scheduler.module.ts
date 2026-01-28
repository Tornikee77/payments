import { Module } from '@nestjs/common'
import { ScheduleModule } from '@nestjs/schedule'

// import { YoomoneyModule } from '../providers/yoomoney/yoomoney.module'

import { SchedulerService } from './scheduler.service'
import { PrismaModule } from 'src/infra/prisma/prisma.module'
import { MailModule } from 'src/libs/mail/mail.module'

@Module({
	imports: [ScheduleModule.forRoot(), PrismaModule, MailModule],
	providers: [SchedulerService]
})
export class SchedulerModule {}
