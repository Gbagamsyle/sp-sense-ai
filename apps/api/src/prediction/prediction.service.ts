import {
  Injectable,
  BadGatewayException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PredictionService {
  constructor(private readonly httpService: HttpService) {}

  async getEngineHealth() {
    try {
      const response = await firstValueFrom(
        this.httpService.get('/health'),
      );

      return response.data;
    } catch (error) {
      throw new BadGatewayException(
        'Could not connect to the prediction engine',
      );
    }
  }
}