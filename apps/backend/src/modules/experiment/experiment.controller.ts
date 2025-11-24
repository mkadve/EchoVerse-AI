import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ExperimentService } from './experiment.service';

@ApiTags('experiments')
@Controller('experiments')
export class ExperimentController {
  constructor(private readonly experimentService: ExperimentService) {}

  @Get()
  list() {
    return this.experimentService.list();
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.experimentService.create(body);
  }
}
