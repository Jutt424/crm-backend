import { IsOptional, IsString, IsEnum, IsArray, IsNumberString } from 'class-validator';

const StatusEnum = ['active','inactive','blocked'] as const;
const PropertyEnum = ['house','apartment','office','commercial'] as const;
const FrequencyEnum = ['weekly','bi-weekly','triweekly','monthly','one-time'] as const;
const PaymentEnum = ['cash','card','check','auto-pay'] as const;

export class GetCustomersDto {
  @IsOptional() @IsString() search?: string;
  @IsOptional() @IsEnum(StatusEnum as any) status?: string;
  @IsOptional() @IsEnum(PropertyEnum as any) property_type?: string;
  @IsOptional() @IsEnum(FrequencyEnum as any) frequency?: string;
  @IsOptional() @IsEnum(PaymentEnum as any) payment_method?: string;
  @IsOptional() @IsString() assigned_agent_id?: string;
  @IsOptional() @IsString() source?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[];
  @IsOptional() @IsString() start_date?: string; // ISO
  @IsOptional() @IsString() end_date?: string;   // ISO
  @IsOptional() @IsNumberString() page?: string; // default 1
  @IsOptional() @IsNumberString() limit?: string; // default 20
  @IsOptional() @IsString() sortBy?: string; // default created_at
  @IsOptional() @IsString() sortOrder?: 'asc' | 'desc';
}
