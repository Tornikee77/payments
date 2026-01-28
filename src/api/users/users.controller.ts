import { Body, Controller, Get, Patch } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'

import { Authorized, Protected } from 'src/common/decorators'

import { GetMeResponse } from './dto'
import { UsersService } from './users.service'

@ApiTags('Users')
@Controller('users')
export class UsersController {
	public constructor(private readonly usersService: UsersService) {}

	@ApiOperation({
		summary: 'Get current user profile',
		description:
			'Returns the currently authenticated user along with active subscription info'
	})
	@ApiOkResponse({
		type: GetMeResponse
	})
	@Protected()
	@Get('@me')
	public async getMe(@Authorized('id') id: string) {
		return await this.usersService.getMe(id)
	}
}
