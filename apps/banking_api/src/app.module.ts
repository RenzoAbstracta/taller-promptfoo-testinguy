import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AzureService } from './azure.service'


@Module({
controllers: [AppController],
providers: [AppService, AzureService],
})
export class AppModule {}