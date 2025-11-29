import { IsEmail, IsOptional, IsString, IsEnum } from "class-validator";

export class createUserDto {

    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

    @IsEnum(['admin', 'employee', 'maid'], { message: 'role must be admin, employee, or maid' })
    role: 'admin' | 'employee' | 'maid';

    @IsOptional()
    @IsString()
    avatar_url?: string;
}
