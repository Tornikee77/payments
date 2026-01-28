import { ApiProperty } from '@nestjs/swagger'

export class GetMeResponse {
	@ApiProperty({ example: 'user_01', description: 'User ID' })
	id: string

	@ApiProperty({ example: 'John Doe', description: 'User full name' })
	name: string

	@ApiProperty({
		example: 'john@example.com',
		description: 'User email address'
	})
	email: string

	@ApiProperty({
		example: true,
		description: 'Whether auto-renewal is enabled'
	})
	isAutoRenewal: boolean
}
