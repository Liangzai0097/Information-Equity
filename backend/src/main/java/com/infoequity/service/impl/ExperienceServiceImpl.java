package com.infoequity.service.impl;

import com.infoequity.dto.request.CommentRequest;
import com.infoequity.dto.request.ExperienceRequest;
import com.infoequity.dto.response.CommentResponse;
import com.infoequity.dto.response.ExperienceResponse;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.mapper.CommentMapper;
import com.infoequity.dto.mapper.ExperienceMapper;
import com.infoequity.entity.postgres.Comment;
import com.infoequity.entity.postgres.Experience;
import com.infoequity.entity.postgres.Like;
import com.infoequity.entity.postgres.User;
import com.infoequity.exception.BadRequestException;
import com.infoequity.exception.ForbiddenException;
import com.infoequity.exception.ResourceNotFoundException;
import com.infoequity.repository.CommentRepository;
import com.infoequity.repository.ExperienceRepository;
import com.infoequity.repository.LikeRepository;
import com.infoequity.repository.UserRepository;
import com.infoequity.service.ExperienceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExperienceServiceImpl implements ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final UserRepository userRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;
    private final ExperienceMapper experienceMapper;
    private final CommentMapper commentMapper;

    @Override
    @Cacheable(value = "experiences", key = "#page + '-' + #size + '-' + #type")
    @Transactional(readOnly = true)
    public PageResponse<ExperienceResponse> getExperiences(int page, int size, String type) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        
        Page<Experience> experiencePage;
        if (type != null && !type.isEmpty()) {
            experiencePage = experienceRepository.findByType(type, pageable);
        } else {
            experiencePage = experienceRepository.findAll(pageable);
        }

        List<ExperienceResponse> content = experiencePage.getContent().stream()
                .map(experienceMapper::toResponse)
                .collect(Collectors.toList());

        return PageResponse.of(content, page, size, experiencePage.getTotalElements());
    }

    @Override
    @Transactional
    public ExperienceResponse getExperienceById(Long id, Long currentUserId) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", id));

        experience.setViewsCount(experience.getViewsCount() + 1);
        experience = experienceRepository.save(experience);

        return experienceMapper.toResponse(experience);
    }

    @Override
    @Transactional
    @CacheEvict(value = "experiences", allEntries = true)
    public ExperienceResponse createExperience(Long userId, ExperienceRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Experience experience = experienceMapper.toEntity(request);
        experience.setUser(user);
        experience.setVerificationStatus("pending");

        experience = experienceRepository.save(experience);

        log.info("Experience created: {} by user: {}", experience.getId(), userId);

        return experienceMapper.toResponse(experience);
    }

    @Override
    @Transactional
    @CacheEvict(value = "experiences", allEntries = true)
    public ExperienceResponse updateExperience(Long id, Long userId, ExperienceRequest request) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", id));

        if (!experience.getUser().getId().equals(userId)) {
            throw new ForbiddenException("You don't have permission to update this experience");
        }

        experienceMapper.updateEntityFromRequest(request, experience);
        experience = experienceRepository.save(experience);

        log.info("Experience updated: {}", id);

        return experienceMapper.toResponse(experience);
    }

    @Override
    @Transactional
    @CacheEvict(value = "experiences", allEntries = true)
    public void deleteExperience(Long id, Long userId) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", id));

        if (!experience.getUser().getId().equals(userId)) {
            throw new ForbiddenException("You don't have permission to delete this experience");
        }

        commentRepository.deleteByExperienceId(id);
        likeRepository.deleteByExperienceId(id);
        experienceRepository.delete(experience);

        log.info("Experience deleted: {}", id);
    }

    @Override
    @Transactional
    public void likeExperience(Long experienceId, Long userId) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", experienceId));

        if (likeRepository.existsByUserIdAndExperienceId(userId, experienceId)) {
            throw new BadRequestException("You have already liked this experience");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Like like = Like.builder()
                .user(user)
                .experience(experience)
                .build();

        likeRepository.save(like);

        experience.setLikesCount(experience.getLikesCount() + 1);
        experienceRepository.save(experience);

        log.info("Experience liked: {} by user: {}", experienceId, userId);
    }

    @Override
    @Transactional
    public void unlikeExperience(Long experienceId, Long userId) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", experienceId));

        Like like = likeRepository.findByUserIdAndExperienceId(userId, experienceId)
                .orElseThrow(() -> new BadRequestException("You have not liked this experience"));

        likeRepository.delete(like);

        experience.setLikesCount(Math.max(0, experience.getLikesCount() - 1));
        experienceRepository.save(experience);

        log.info("Experience unliked: {} by user: {}", experienceId, userId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CommentResponse> getComments(Long experienceId) {
        List<Comment> comments = commentRepository.findByExperienceId(experienceId);
        return comments.stream()
                .map(commentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CommentResponse addComment(Long experienceId, Long userId, CommentRequest request) {
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", experienceId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Comment comment = Comment.builder()
                .experience(experience)
                .user(user)
                .content(request.getContent())
                .build();

        comment = commentRepository.save(comment);

        experience.setCommentsCount(experience.getCommentsCount() + 1);
        experienceRepository.save(experience);

        log.info("Comment added to experience: {} by user: {}", experienceId, userId);

        return commentMapper.toResponse(comment);
    }
}
