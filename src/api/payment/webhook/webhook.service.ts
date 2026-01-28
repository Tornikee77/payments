import { Injectable } from '@nestjs/common'
import { StripeService } from '../providers/stripe/stripe.service'
import { PaymentHandler } from '../payment.handler'

@Injectable()
export class WebhookService {
	public constructor(
		private readonly paymentHandler: PaymentHandler,
		// private readonly yoomoneyService: YoomoneyService,
		private readonly stripeService: StripeService
		// private readonly cryptoService: CryptoService
	) {}

	public async handleStripe(rawBody: Buffer, sig: string) {
		const event = await this.stripeService.parseEvent(rawBody, sig)

		console.log('Stripe webhook: ', event)
		const result = await this.stripeService.handleWebhook(event)
		if (!result) return { ok: true }
		return await this.paymentHandler.processResult(result)
	}
}
