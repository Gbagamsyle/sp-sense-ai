import { Controller, Get } from '@nestjs/common';
import { PredictionService } from './prediction.service.js';

@Controller('prediction-engine')
export class PredictionController {
  constructor(
    private readonly predictionService: PredictionService,
  ) {}

  @Get('health')
  getEngineHealth() {
    return this.predictionService.getEngineHealth();
  }
}