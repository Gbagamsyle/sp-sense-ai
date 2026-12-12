import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { PredictionController } from './prediction.controller.js';
import { PredictionService } from './prediction.service.js';

@Module({
  imports: [
    HttpModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.get<string>(
          'PREDICTION_ENGINE_URL',
          'http://127.0.0.1:8000',
        ),
        timeout: 5000,
      }),
    }),
  ],
  controllers: [PredictionController],
  providers: [PredictionService],
})
export class PredictionModule {}