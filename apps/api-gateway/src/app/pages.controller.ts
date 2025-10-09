import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class PagesController {
  @Get()
  @Render('app/page') // path relative to the Next.js `dir` (without extension)
  home() {
    return { message: 'Hello from NestJS!' }; // props passed to the page
  }
}
