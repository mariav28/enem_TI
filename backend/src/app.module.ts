import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ActivitiesModule } from './activities/activities.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports: [ActivitiesModule, ContactModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
