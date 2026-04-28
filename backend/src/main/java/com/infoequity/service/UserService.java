package com.infoequity.service;

import com.infoequity.dto.request.ProfileUpdateRequest;
import com.infoequity.dto.response.UserResponse;

public interface UserService {

    UserResponse getUserById(Long id);

    UserResponse getCurrentUser(Long userId);

    UserResponse updateCurrentUser(Long userId, ProfileUpdateRequest request);
}
