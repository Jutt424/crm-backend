import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { LoginDTO } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { createUserDto } from 'src/user/dto/create-user.dto';
@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) { }
    async validateUser(loginDto: LoginDTO) {
        const user = await this.userService.findByEmail(loginDto.email);
        if (!user) {
            throw new UnauthorizedException('Email not found');
        }

        const hash = (user as any).password_hash;
        if (!hash) {
            throw new UnauthorizedException('Password not set');
        }

        const isPasswordValid = await bcrypt.compare(loginDto.password, hash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid password');
        }

        return user;
    }
    issueAccessToken(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return this.jwtService.sign(payload);
    }

    async updatedUser(userId: string, updateUserDto: any) {
        return this.userService.updateUser(userId, updateUserDto);
    }

    async getProfile(userId: string) {
        const user = await this.userService.findById(userId);
        const { password_hash, ...safe } = user || {};
        return safe;

    }

    async registerUser(createUserDTo: createUserDto) {
        const existingUser = await this.userService.findByEmail(createUserDTo.email);
        if (existingUser) {
            throw new UnauthorizedException('Email already in use');
        }

        return this.userService.createUser(createUserDTo);
    }
}
