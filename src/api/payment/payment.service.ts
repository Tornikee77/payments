import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/infra/prisma/prisma.service'
import { InitPaymentRequest } from './dto'

@Injectable()
export class PaymentService {
	public constructor(private readonly prismaService: PrismaService) {}

	public async getHistory(user: User) {
		const payments = await this.prismaService.transaction.findMany({
			where: {
				userId: user.id
			},
			orderBy: {
				createdAt: 'desc'
			},
			include: {
				subscription: {
					include: {
						plan: true
					}
				}
			}
		})

		const formatted = payments.map(payment => ({
			id: payment.id,
			createdAt: payment.createdAt,
			plan: payment.subscription.plan.title,
			amount: payment.amount,
			provider: payment.provider,
			status: payment.status
		}))

		return formatted
	}

	public async init(dto: InitPaymentRequest, user: User) {
		const { planId, billingPeriod, provider } = dto

		const plan = await this.prismaService.plan.findUnique({
			where: {
				id: planId
			}
		})

		if (!plan) throw new NotFoundException('Subscription plan not found')

		const amount =
			billingPeriod === billingPeriod.YEARLY
				? plan.monthlyPrice
				: plan.yearlyPrice

		const transaction = await this.prismaService.transaction.create({
			data: {
				amount,
				provider,
				billingPeriod,
				user: {
					connect: {
						id: user.id
					}
				},
				subscription: {
					connectOrCreate: {
						where: {
							userId: user.id
						},
						create: {
							user: {
								connect: {
									id: user.id
								}
							},
							plan: {
								connect: {
									id: plan.id
								}
							}
						}
					}
				}
			}
		})

		let payment: any
		switch (provider) {
			case PaymentProvider.YookassaService:
				break
			case PaymentProvider.STRIPE:
				break
			case PaymentProvider.CRYPTOPAY:
				break
			case PaymentProvider.STARS:
				break
		}

		await this.prismaService.transaction.update({
			where: { id: transaction.id },
			data: {
				providerMeta: payment
			}
		})
		if (provider === PaymentProvider.YOOKASSA) {
			return {
				id: transaction.id,
				token: payment.confirmation.confirmation_token
			}
		}
	}
}
