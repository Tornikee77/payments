import { Injectable, Logger } from '@nestjs/common'
import { CreateMailDto } from './dto/create-mail.dto'
import { UpdateMailDto } from './dto/update-mail.dto'

@Injectable()
export class MailService {
	private readonly logger = new Logger(MailService.name)
	private readonly APP_URl: string
}
