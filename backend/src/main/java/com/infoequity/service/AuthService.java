package com.infoequity.service;

import com.infoequity.dto.request.LoginRequest;
import com.infoequity.dto.request.ProfileUpdateRequest;
import com.infoequity.dto.request.RegisterRequest;
import com.infoequity.dto.response.AuthResponse;
import com.infoequity.dto.response.UserResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

    UserResponse getCurrentUser(Long userId);

    UserResponse updateProfile(Long userId, ProfileUpdateRequest request);

    void logout(Long userId);
}
