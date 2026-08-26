import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { SendContactMessageUseCase } from '../../use-cases/send-contact-message.use-case';
import { SendContactMessageDto } from '../dto/send-contact-message.dto';
import { ContactMessage } from '../../domain/entities/contact-message.entity';

@Controller('contact')
export class ContactController {
  constructor(private readonly sendContactMessageUseCase: SendContactMessageUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async sendContactMessage(@Body() dto: SendContactMessageDto): Promise<ContactMessage> {
    return this.sendContactMessageUseCase.execute(dto);
  }
}
