import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module';
import { HealthModule } from './health/health.module';
import { CustomersModule } from './customers/customers.module';

@Module({
  imports: [AuthModule, UserModule,ConfigModule.forRoot({ isGlobal:true }), SupabaseModule, HealthModule, CustomersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
