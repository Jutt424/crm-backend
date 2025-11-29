import { PartialType } from '@nestjs/mapped-types';
import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { createUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(createUserDto) {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

}
