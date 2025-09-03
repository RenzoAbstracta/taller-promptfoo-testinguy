import { Body, Controller, Header, Post } from '@nestjs/common'
import { AppService } from './app.service'


class AskDto {
  question!: string
}


@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('ask')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  async ask(@Body() body: AskDto): Promise<string> {
    const q = (body?.question ?? '').toString()
    const answer = await this.appService.answer(q)
    return answer
  }
}