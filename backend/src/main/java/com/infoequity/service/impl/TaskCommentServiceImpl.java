package com.infoequity.service.impl;

import com.infoequity.dto.request.TaskCommentRequest;
import com.infoequity.dto.response.TaskCommentResponse;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.UserSummary;
import com.infoequity.entity.postgres.Task;
import com.infoequity.entity.postgres.TaskComment;
import com.infoequity.entity.postgres.User;
import com.infoequity.exception.ResourceNotFoundException;
import com.infoequity.exception.BadRequestException;
import com.infoequity.repository.TaskRepository;
import com.infoequity.repository.TaskCommentRepository;
import com.infoequity.repository.UserRepository;
import com.infoequity.service.TaskCommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class TaskCommentServiceImpl implements TaskCommentService {

    private final TaskCommentRepository taskCommentRepository;
    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public TaskCommentResponse createComment(Long taskId, TaskCommentRequest request, Long authorId) {
        log.info("Creating comment for task id: {} by user: {}", taskId, authorId);

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + authorId));

        TaskComment comment = TaskComment.builder()
                .content(request.getContent())
                .task(task)
                .user(author)
                .build();

        TaskComment savedComment = taskCommentRepository.save(comment);
        log.info("Comment created successfully with id: {}", savedComment.getId());

        return mapToTaskCommentResponse(savedComment);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskCommentResponse getCommentById(Long commentId, Long userId) {
        log.info("Fetching comment with id: {} for user: {}", commentId, userId);

        TaskComment comment = taskCommentRepository.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + commentId));

        return mapToTaskCommentResponse(comment);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<TaskCommentResponse> getCommentsByTaskId(Long taskId, Pageable pageable, Long userId) {
        log.info("Fetching comments for task id: {} for user: {}", taskId, userId);

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        List<TaskComment> comments = taskCommentRepository.findByTaskId(taskId);

        List<TaskCommentResponse> commentResponses = comments.stream()
                .map(this::mapToTaskCommentResponse)
                .collect(Collectors.toList());

        return PageResponse.<TaskCommentResponse>builder()
                .content(commentResponses)
                .pageNumber(0)
                .pageSize(comments.size())
                .totalElements(comments.size())
                .totalPages(1)
                .last(true)
                .build();
    }

    @Override
    @Transactional
    public void deleteComment(Long commentId, Long deleterId) {
        log.info("Deleting comment with id: {} by user: {}", commentId, deleterId);

        TaskComment comment = taskCommentRepository.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + commentId));

        taskCommentRepository.delete(comment);
        log.info("Comment deleted successfully with id: {}", commentId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskCommentResponse> getCommentsByAuthor(Long authorId, Pageable pageable) {
        log.info("Fetching comments by author id: {}", authorId);

        List<TaskComment> comments = taskCommentRepository.findByUserId(authorId);
        return comments.stream()
                .map(this::mapToTaskCommentResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskCommentResponse> getRecentComments(int limit) {
        log.info("Fetching recent comments with limit: {}", limit);

        List<TaskComment> comments = taskCommentRepository.findAll();
        return comments.stream()
                .limit(limit)
                .map(this::mapToTaskCommentResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteCommentsByTaskId(Long taskId) {
        log.info("Deleting all comments for task id: {}", taskId);

        List<TaskComment> comments = taskCommentRepository.findByTaskId(taskId);
        taskCommentRepository.deleteAll(comments);
        log.info("All comments for task id: {} deleted successfully", taskId);
    }

    @Override
    @Transactional(readOnly = true)
    public long getCommentCountByTaskId(Long taskId) {
        log.info("Getting comment count for task id: {}", taskId);
        return taskCommentRepository.countByTaskId(taskId);
    }

    @Override
    @Transactional
    public void validateComment(TaskCommentRequest request) {
        if (request.getContent() == null || request.getContent().trim().isEmpty()) {
            throw new BadRequestException("Comment content is required");
        }
        if (request.getContent().length() > 2000) {
            throw new BadRequestException("Comment content must not exceed 2000 characters");
        }
    }

    private TaskCommentResponse mapToTaskCommentResponse(TaskComment comment) {
        return TaskCommentResponse.builder()
                .id(comment.getId())
                .content(comment.getContent())
                .user(UserSummary.builder()
                        .id(comment.getUser().getId())
                        .username(comment.getUser().getStudentId())
                        .email(comment.getUser().getEmail())
                        .build())
                .createdAt(comment.getCreatedAt())
                .build();
    }
}