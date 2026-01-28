import { Controller } from '@nestjs/common';
import { YoomoneyService } from './yoomoney.service';

@Controller('yoomoney')
export class YoomoneyController {
  constructor(private readonly yoomoneyService: YoomoneyService) {}
}
