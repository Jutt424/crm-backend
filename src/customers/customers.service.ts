import { Inject, Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { SupabaseClient } from '@supabase/supabase-js';
import { GetCustomersDto } from './dto/get-customers.dto';

@Injectable()
export class CustomersService {
  constructor(@Inject('SUPABASE') private readonly supabase: SupabaseClient) {}
  async create(createCustomerDto: CreateCustomerDto) {
    const { data, error } = await this.supabase
    .from('customers')
    .insert([createCustomerDto])
    .select('*')
    .single();
    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  async findAll(query: GetCustomersDto) {
    const {
      search,
      status,
      property_type,
      frequency,
      payment_method,
      assigned_agent_id,
      source,
      tags,
      start_date,
      end_date,
      page = '1',
      limit = '20',
      sortBy = 'created_at',
      sortOrder = 'desc',
    } = query;

    let q = this.supabase
      .from('customers')
      .select('*', { count: 'exact' });

    if (search) {
      const term = `%${search}%`;
      q = q.or(
        `name.ilike.${term},email.ilike.${term},phone.ilike.${term},address.ilike.${term}`,
      );
    }
    if (status) q = q.eq('status', status);
    if (property_type) q = q.eq('property_type', property_type);
    if (frequency) q = q.eq('frequency', frequency);
    if (payment_method) q = q.eq('payment_method', payment_method);
    if (assigned_agent_id) q = q.eq('assigned_agent_id', assigned_agent_id);
    if (source) q = q.eq('source', source);
    if (tags && tags.length) q = q.overlaps('tags', tags);
    if (start_date) q = q.gte('created_at', start_date);
    if (end_date) q = q.lte('created_at', end_date);

    const pageNum = Math.max(Number(page) || 1, 1);
    const limitNum = Math.max(Number(limit) || 20, 1);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    const { data, error, count } = await q
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(from, to);

    if (error) {
      throw new Error(error.message);
    }
    return {
      data: data ?? [],
      total: count ?? 0,
      page: pageNum,
      limit: limitNum,
      totalPages: count ? Math.ceil(count / limitNum) : 0,
    };
  }

  async findOne(id: string) {
    const { data, error } = await this.supabase
    .from('customers')
    .select('*')
    .eq('id', id)
    .single();
    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    const { data, error } = await this.supabase
    .from('customers')
    .update(updateCustomerDto)
    .eq('id', id)
    .select('*')
    .single();
    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  async remove(id: string) {
    const { data, error } = await this.supabase
    .from('customers')
    .delete()
    .eq('id', id)
    .select('*')
    .single();
    if (error) {
      throw new Error(error.message);
    }
    return data;
  }
}
