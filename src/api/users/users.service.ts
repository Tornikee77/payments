import { Injectable } from '@nestjs/common'

import { PrismaService } from 'src/infra/prisma/prisma.service'

@Injectable()
export class UsersService {
	public constructor(private readonly prismaService: PrismaService) {}

	public async getMe(id: string) {
		const user = await this.prismaService.user.findUnique({
			where: {
				id
			},
			select: {
				id: true,
				name: true,
				email: true
			}
		})

		return user
	}
}
