import { Injectable, Logger } from '@nestjs/common'
import { Cron, CronExpression } from '@nestjs/schedule'
import {
	PaymentProvider,
	SubscriptionStatus,
	TransactionStatus
} from '@prisma/client'
import { PrismaService } from 'src/infra/prisma/prisma.service'
import { MailService } from 'src/libs/mail/mail.service'

// Yoomoney removed: using Stripe-only flow

@Injectable()
export class SchedulerService {
	private readonly logger = new Logger(SchedulerService.name)

	public constructor(
		private readonly prismaService: PrismaService,
		private readonly mailService: MailService
	) {}

	// cron test message every 5 seccond
	// @Cron(CronExpression.EVERY_5_SECONDS)
	// handleCron() {
	// 	this.logger.debug('Cron job executed every 5 seconds')
	// }

	@Cron(CronExpression.EVERY_12_HOURS)
	public async handleAutoBilling() {
		// search for users who have active subscriptions that have expired and have auto-renewal enabled
		const users = await this.prismaService.user.findMany({
			where: {
				subscription: {
					endDate: {
						lte: new Date()
					},
					status: SubscriptionStatus.ACTIVE
				},
				isAutoRenewal: true
			},
			// include subscription and plan data for billing purposes
			include: {
				subscription: {
					include: {
						plan: true
					}
				}
			}
		})

		if (users.length === 0) {
			this.logger.log('⚠️ No users found for auto-billing')
			return
		}

		this.logger.log(`🔍 Found ${users.length} users for auto-billing`)

		// ბოლო წარმატებული ტრანზაქციის საფუძველზე ავტომატური გადახდის განხორციელება
		for (const user of users) {
			const lastTransaction =
				await this.prismaService.transaction.findFirst({
					where: {
						userId: user.id,
						status: TransactionStatus.SUCCEEDED
					},
					orderBy: {
						createdAt: 'desc'
					}
				})

			if (!lastTransaction) continue

			// Auto-billing via Stripe is handled by Stripe subscriptions/webhooks.
			// No direct charge attempt here; Yoomoney flow removed.
		}
	}

	@Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
	public async expireSubscriptions() {
		const now = new Date()

		const subscriptions =
			await this.prismaService.userSubscription.findMany({
				where: {
					status: SubscriptionStatus.ACTIVE,
					endDate: {
						lte: now
					}
				},
				include: {
					user: {
						include: {
							transactions: {
								where: {
									status: TransactionStatus.SUCCEEDED
								},
								orderBy: {
									createdAt: 'desc'
								},
								take: 1
							}
						}
					},
					plan: true
				}
			})

		const filteredSubscriptions = subscriptions.filter(sub => {
			const lastTransaction = sub.user.transactions[0]

			if (!lastTransaction) return false

			switch (lastTransaction.provider) {
				case PaymentProvider.YOOKASSA:
				case PaymentProvider.STRIPE:
					return sub.user.isAutoRenewal === false

				case PaymentProvider.CRYPTOPAY:
					return true

				default:
					return false
			}
		})

		if (!filteredSubscriptions.length) {
			this.logger.log('✅ No subscriptions to process')
			return
		}

		for (const subscription of subscriptions) {
			const user = subscription.user

			await this.prismaService.userSubscription.update({
				where: {
					id: subscription.id
				},
				data: {
					status: SubscriptionStatus.EXPIRED
				}
			})

			await this.mailService.sendSubscriptionExpiredEmail(user)

			this.logger.log(`🔒 Subscription expired for ${user.email}`)
		}
	}
}
