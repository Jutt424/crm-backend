import { Inject, Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { UpdateUserDto } from './dto/update-user.dto';
import { createUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';

@Injectable()
export class UserService {
    constructor(@Inject('SUPABASE') private readonly supabase: SupabaseClient) {}
    async findById(userId: string) {
        const { data, error } = await this.supabase
            .from('app_users')
            .select('*')
            .eq('id', userId)
            .single();

        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    async findByEmail(email: string) {
        const { data, error } = await this.supabase
            .from('app_users')
            .select('*')
            .eq('email', email)
            .maybeSingle();

        if (error) {
            throw new Error(error.message);
        }
        return data || null;
    }

    async listUsers() {
        const { data, error } = await this.supabase
            .from('app_users')
            .select('*');

        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    async updateUser(userId: string, updateUserDto: UpdateUserDto) {
        const { data, error } = await this.supabase
            .from('app_users')
            .update(updateUserDto)
            .eq('id', userId)
            .single();
            if (error) {
                throw new Error(error.message);
            }
            return data;
    }

    async createUser(createUserDto: createUserDto) {
        if (!createUserDto.password) {
            throw new Error('Password is required');
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const payload = {
            id: randomUUID(),
            name: createUserDto.name,
            email: createUserDto.email,
            role: createUserDto.role,
            avatar_url: createUserDto.avatar_url || null,
            password_hash: hashedPassword,
        };

        const { data, error } = await this.supabase
            .from('app_users')
            .insert(payload)
            .select('*')
            .single();

        if (error) {
            throw new Error(error.message);
        }
        const result = data ?? payload;
        const { password_hash, password, ...safe } = result as any;
        return safe;
    }

}
