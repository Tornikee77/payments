import { Module } from '@nestjs/common'
import { WebhookService } from './webhook.service'
import { WebhookController } from './webhook.controller'
import { StripeModule } from '../providers/stripe/stripe.module'
import { PaymentHandler } from '../payment.handler'
import { PrismaModule } from 'src/infra/prisma/prisma.module'

@Module({
	imports: [StripeModule, PrismaModule],
	controllers: [WebhookController],
	providers: [WebhookService, PaymentHandler]
})
export class WebhookModule {}
