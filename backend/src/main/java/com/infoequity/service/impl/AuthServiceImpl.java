package com.infoequity.service.impl;

import com.infoequity.dto.request.LoginRequest;
import com.infoequity.dto.request.ProfileUpdateRequest;
import com.infoequity.dto.request.RegisterRequest;
import com.infoequity.dto.response.AuthResponse;
import com.infoequity.dto.response.UserResponse;
import com.infoequity.dto.mapper.UserMapper;
import com.infoequity.entity.postgres.User;
import com.infoequity.exception.BadRequestException;
import com.infoequity.exception.ResourceNotFoundException;
import com.infoequity.exception.UnauthorizedException;
import com.infoequity.repository.UserRepository;
import com.infoequity.security.JwtTokenProvider;
import com.infoequity.security.SecurityUtils;
import com.infoequity.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final UserMapper userMapper;
    private final SecurityUtils securityUtils;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        if (userRepository.existsByStudentId(request.getStudentId())) {
            throw new BadRequestException("Student ID already registered");
        }

        User user = User.builder()
                .studentId(request.getStudentId())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .school(request.getSchool())
                .major(request.getMajor())
                .grade(request.getGrade())
                .interests(request.getInterests())
                .isActive(true)
                .build();

        user = userRepository.save(user);

        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getId());

        log.info("User registered successfully: {}", user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .user(userMapper.toResponse(user))
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password");
        }

        if (user.getIsActive() == null || !user.getIsActive()) {
            throw new UnauthorizedException("Account is deactivated");
        }

        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getId());

        log.info("User logged in successfully: {}", user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .user(userMapper.toResponse(user))
                .build();
    }

    @Override
    public void logout(Long userId) {
        log.info("User logged out: {}", userId);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return userMapper.toResponse(user);
    }

    @Override
    @Transactional
    public UserResponse updateProfile(Long userId, ProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (request.getSchool() != null) {
            user.setSchool(request.getSchool());
        }
        if (request.getMajor() != null) {
            user.setMajor(request.getMajor());
        }
        if (request.getGrade() != null) {
            user.setGrade(request.getGrade());
        }
        if (request.getInterests() != null) {
            user.setInterests(request.getInterests());
        }
        if (request.getSkills() != null) {
            user.setSkills(request.getSkills());
        }
        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(request.getAvatarUrl());
        }

        user = userRepository.save(user);

        log.info("User profile updated: {}", user.getEmail());

        return userMapper.toResponse(user);
    }
}
