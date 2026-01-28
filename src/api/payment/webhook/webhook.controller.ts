import {
	Body,
	Controller,
	Headers,
	HttpCode,
	HttpStatus,
	Ip,
	Logger,
	Post,
	type RawBodyRequest,
	Req,
	UnauthorizedException
} from '@nestjs/common'
import { WebhookService } from './webhook.service'
import { ApiOperation } from '@nestjs/swagger'
import type { Request } from 'express'

@Controller('webhook')
export class WebhookController {
	private readonly logger = new Logger(WebhookController.name)

	public constructor(private readonly webhookService: WebhookService) {}

	@ApiOperation({
		summary: 'Handle Yookassa webhook',
		description:
			'Processes incoming Yookassa payment notifications and updates payment status accordingly.'
	})
	@Post('yookassa')
	@HttpCode(HttpStatus.OK)
	public async handleYookassa(@Body() dto: any, @Ip() ip: string) {
		// return await this.webhookService.handleYookassa(dto, ip)
		console.log('YookasaWebhook')
	}

	@ApiOperation({
		summary: 'Handle Stripe webhook',
		description:
			'Handles incoming Stripe payment events using the signature for verification.'
	})
	@Post('stripe')
	@HttpCode(HttpStatus.OK)
	public async handleStripe(
		@Req() req: RawBodyRequest<Request>,
		@Headers('stripe-signature') sig: string
	) {
		if (!sig) throw new UnauthorizedException('Missing signature')
		return await this.webhookService.handleStripe(req.rawBody!, sig)
	}
}
