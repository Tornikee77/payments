import { Module } from '@nestjs/common'
import { PrismaModule } from 'src/infra/prisma/prisma.module'
import { PaymentService } from './payment.service'
import { PaymentController } from './payment.controller'
import { YoomoneyModule } from './providers/yoomoney/yoomoney.module';
import { StripeModule } from './providers/stripe/stripe.module';

@Module({
	imports: [PrismaModule, YoomoneyModule, StripeModule],
	controllers: [PaymentController],
	providers: [PaymentService]
})
export class PaymentModule {}
