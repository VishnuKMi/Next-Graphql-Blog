// Google auth strategy needs rest api setup.

import { Controller, Get, Request, Res, UseGuards } from '@nestjs/common';
import { GoogleAuthGuard } from './guards/google-auth/google-auth.guard';
import { AuthService } from './auth.service';
import { Response } from 'express';
import { JwtAuthGuard } from './guards/jwt-auth/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(GoogleAuthGuard)
  @Get('google/login')
  googleLogin() {}

  @UseGuards(GoogleAuthGuard)
  @Get('google/callback')
  async googleCallback(@Request() req, @Res() res: Response) {
    // console.log('user:', req.user)

    // create a session access token for client access
    const userData = await this.authService.login(req.user);

    const frontendUrl = `http://localhost:3000/api/auth/google/callback?userId=${userData.id}&name=${encodeURIComponent(userData.name)}&avatar=${encodeURIComponent(userData.avatar || '')}&accessToken=${userData.accessToken}`;
    res.redirect(frontendUrl);
  }

  @UseGuards(JwtAuthGuard)
  @Get('verify-token')
  verify() {
    return 'ok';
  }
}
