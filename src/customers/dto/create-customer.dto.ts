import {
  IsArray,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

const StatusEnum = ['active', 'inactive', 'blocked'] as const;
const PropertyEnum = ['house', 'apartment', 'office', 'commercial'] as const;
const FrequencyEnum = ['weekly', 'bi-weekly', 'triweekly', 'monthly', 'one-time'] as const;
const PaymentEnum = ['cash', 'card', 'check', 'auto-pay'] as const;
const PreferredTimeEnum = ['morning', 'afternoon', 'evening'] as const;

export class CreateCustomerDto {
  @IsString()
  @MaxLength(200)
  name: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: 'status must be active, inactive, or blocked' })
  status?: (typeof StatusEnum)[number];

  @IsOptional()
  @IsEnum(PropertyEnum, { message: 'property_type must be house, apartment, office, or commercial' })
  property_type?: (typeof PropertyEnum)[number];

  @IsOptional()
  @IsEnum(FrequencyEnum, {
    message: 'frequency must be weekly, bi-weekly, triweekly, monthly, or one-time',
  })
  frequency?: (typeof FrequencyEnum)[number];

  @IsOptional()
  @IsEnum(PaymentEnum, { message: 'payment_method must be cash, card, check, or auto-pay' })
  payment_method?: (typeof PaymentEnum)[number];

  @IsOptional()
  @IsEnum(PreferredTimeEnum, { message: 'preferred_time must be morning, afternoon, or evening' })
  preferred_time?: (typeof PreferredTimeEnum)[number];

  @IsOptional()
  @IsString()
  source?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  special_instructions?: string;

  @IsOptional()
  @IsString()
  access_instructions?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  service_preferences?: string[];

  @IsOptional()
  @IsString()
  assigned_agent_id?: string;

  @IsOptional()
  @IsString()
  ghl_customer_id?: string;

  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;
}
