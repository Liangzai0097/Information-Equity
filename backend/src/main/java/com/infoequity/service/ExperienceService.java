package com.infoequity.service;

import com.infoequity.dto.request.CommentRequest;
import com.infoequity.dto.request.ExperienceRequest;
import com.infoequity.dto.response.CommentResponse;
import com.infoequity.dto.response.ExperienceResponse;
import com.infoequity.dto.response.PageResponse;

import java.util.List;

public interface ExperienceService {

    PageResponse<ExperienceResponse> getExperiences(int page, int size, String type);

    ExperienceResponse getExperienceById(Long id, Long currentUserId);

    ExperienceResponse createExperience(Long userId, ExperienceRequest request);

    ExperienceResponse updateExperience(Long id, Long userId, ExperienceRequest request);

    void deleteExperience(Long id, Long userId);

    void likeExperience(Long experienceId, Long userId);

    void unlikeExperience(Long experienceId, Long userId);

    List<CommentResponse> getComments(Long experienceId);

    CommentResponse addComment(Long experienceId, Long userId, CommentRequest request);
}
