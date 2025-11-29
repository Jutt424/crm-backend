import { Controller, Get, Inject, ServiceUnavailableException } from '@nestjs/common';

@Controller('health')
export class HealthController {
  constructor(@Inject('SUPABASE') private readonly supabase: any) {}

  @Get('db')
  async checkDb() {
    const { error } = await this.supabase.from('bookings').select('id').limit(1);
    if (error) throw new ServiceUnavailableException('DB unreachable');
    return { status: 'ok' };
  }
}