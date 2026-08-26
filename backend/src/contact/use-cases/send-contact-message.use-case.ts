import { Injectable, Logger } from '@nestjs/common';
import { SendContactMessageDto } from '../presentation/dto/send-contact-message.dto';
import { ContactMessage } from '../domain/entities/contact-message.entity';
import { v4 as uuidv4 } from 'uuid'; // need to install uuid

@Injectable()
export class SendContactMessageUseCase {
  private readonly logger = new Logger(SendContactMessageUseCase.name);

  async execute(dto: SendContactMessageDto): Promise<ContactMessage> {
    const message = new ContactMessage(
      uuidv4(),
      dto.name,
      dto.email,
      dto.subject,
      dto.message,
      new Date(),
    );

    this.logger.log(`Received contact message from ${message.email} (subject: ${message.subject})`);
    
    // In a real app, we would save this to a repo and maybe send an email.
    return message;
  }
}
