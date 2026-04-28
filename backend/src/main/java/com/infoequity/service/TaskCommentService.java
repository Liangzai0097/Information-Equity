package com.infoequity.service;

import com.infoequity.dto.request.TaskCommentRequest;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.TaskCommentResponse;
import com.infoequity.exception.BadRequestException;
import com.infoequity.exception.ResourceNotFoundException;

public interface TaskCommentService {

    /**
     * Create a new comment on a task
     * @param taskId Task ID to comment on
     * @param request Comment creation request with validation
     * @param authorId ID of the user creating the comment
     * @return Created comment response
     * @throws ResourceNotFoundException if task not found
     * @throws BadRequestException if request validation fails
     */
    TaskCommentResponse createComment(Long taskId, TaskCommentRequest request, Long authorId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Get comment by ID
     * @param id Comment ID
     * @return Comment response
     * @throws ResourceNotFoundException if comment not found
     */
    TaskCommentResponse getCommentById(Long id) throws ResourceNotFoundException;

    /**
     * Get all comments for a specific task
     * @param taskId Task ID
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated comment responses for the task
     * @throws ResourceNotFoundException if task not found
     */
    PageResponse<TaskCommentResponse> getCommentsByTaskId(Long taskId, int page, int size)
            throws ResourceNotFoundException;

    /**
     * Delete a comment
     * @param id Comment ID to delete
     * @param userId ID of the user requesting deletion
     * @throws ResourceNotFoundException if comment not found
     * @throws BadRequestException if user doesn't have permission to delete
     */
    void deleteComment(Long id, Long userId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Update a comment
     * @param id Comment ID to update
     * @param request Comment update request with validation
     * @param userId ID of the user updating the comment
     * @return Updated comment response
     * @throws ResourceNotFoundException if comment not found
     * @throws BadRequestException if request validation fails or user doesn't have permission
     */
    TaskCommentResponse updateComment(Long id, TaskCommentRequest request, Long userId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Get comments by author
     * @param authorId Author ID
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated comment responses by the author
     */
    PageResponse<TaskCommentResponse> getCommentsByAuthor(Long authorId, int page, int size);

    /**
     * Get recent comments across all tasks
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated recent comment responses
     */
    PageResponse<TaskCommentResponse> getRecentComments(int page, int size);

    /**
     * Validate comment data
     * @param request Comment request to validate
     * @throws BadRequestException if validation fails
     */
    void validateComment(TaskCommentRequest request) throws BadRequestException;

    /**
     * Check if user has permission to modify comment
     * @param commentId Comment ID
     * @param userId User ID
     * @return true if user can modify the comment
     * @throws ResourceNotFoundException if comment not found
     */
    boolean canUserModifyComment(Long commentId, Long userId) throws ResourceNotFoundException;

    /**
     * Get comment count for a task
     * @param taskId Task ID
     * @return Number of comments for the task
     * @throws ResourceNotFoundException if task not found
     */
    long getCommentCountByTaskId(Long taskId) throws ResourceNotFoundException;

    /**
     * Like/Unlike a comment
     * @param commentId Comment ID
     * @param userId User ID
     * @param like true to like, false to unlike
     * @return Updated comment response
     * @throws ResourceNotFoundException if comment not found
     * @throws BadRequestException if operation is invalid
     */
    TaskCommentResponse toggleCommentLike(Long commentId, Long userId, boolean like)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Bulk delete comments by task ID
     * @param taskId Task ID
     * @throws ResourceNotFoundException if task not found
     */
    void deleteCommentsByTaskId(Long taskId) throws ResourceNotFoundException;
}