import { Module } from '@nestjs/common';
import { supabaseProvider } from './supabase.provider';

@Module({
    providers: [supabaseProvider],
    exports: ['SUPABASE'],
})
export class SupabaseModule {}
