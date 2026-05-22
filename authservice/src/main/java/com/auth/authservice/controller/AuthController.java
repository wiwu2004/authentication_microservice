package com.auth.authservice.controller;

import com.auth.authservice.model.RefreshToken;
import com.auth.authservice.model.Role;
import com.auth.authservice.model.User;
import com.auth.authservice.security.jwt.JwtService;
import com.auth.authservice.service.RefreshTokenService;
import com.auth.authservice.service.UserService;
import com.auth.authservice.dto.LoginRequest;
import com.auth.authservice.dto.LoginResponse;
import com.auth.authservice.dto.RegisterRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final RefreshTokenService refreshTokenService;
    private final JwtService jwtService;


    @PostMapping("/register")
    public User register(@Valid @RequestBody RegisterRequest request) {

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole(Role.USER);

        return userService.createUser(user);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {

        return userService.login(
                request.getEmail(),
                request.getPassword()
        );
    }
    @PostMapping("/refresh")
    public LoginResponse refresh(@RequestParam String refreshToken) {

        RefreshToken token = refreshTokenService.validate(refreshToken);

        User user = token.getUser();

        String newAccessToken = jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new LoginResponse(newAccessToken, refreshToken);
    }

    @PostMapping("/logout")
    public String logout(@RequestParam String refreshToken) {

        refreshTokenService.delete(refreshToken);

        return "Logout realizado com sucesso";
    }



}
