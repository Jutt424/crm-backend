import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { LoginDTO } from './dto/login.dto';
import { AuthService } from './auth.service';
import { UpdateUserDto } from 'src/user/dto/update-user.dto';
import { AuthGuard } from './jwt-auth.guard';
import { createUserDto } from 'src/user/dto/create-user.dto';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { Role } from 'src/user/user.types';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
    @Post('login')
    async login(@Body() loginDto: LoginDTO) {
        const user = await this.authService.validateUser(loginDto);
        const accessToken = this.authService.issueAccessToken(user);

        return {
            access_token: accessToken,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
        };
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    getProfile(@Request() req) {
        const userId = req.user.sub;
        return this.authService.getProfile(userId);
    }

    @Patch(':id')
    async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.authService.updatedUser(id, updateUserDto);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.Admin)
    @Post('register')
    async register(@Body() createUserDTo: createUserDto) {
        return this.authService.registerUser(createUserDTo);
    }
}
