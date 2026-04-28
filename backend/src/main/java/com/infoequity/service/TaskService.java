package com.infoequity.service;

import com.infoequity.dto.request.TaskRequest;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.TaskResponse;
import com.infoequity.dto.response.TaskStatsResponse;
import com.infoequity.exception.BadRequestException;
import com.infoequity.exception.ResourceNotFoundException;

import java.util.List;

public interface TaskService {

    /**
     * Create a new task
     * @param request Task creation request with validation
     * @param creatorId ID of the user creating the task
     * @return Created task response
     * @throws BadRequestException if request validation fails
     */
    TaskResponse createTask(TaskRequest request, Long creatorId) throws BadRequestException;

    /**
     * Get task by ID
     * @param id Task ID
     * @return Task response
     * @throws ResourceNotFoundException if task not found
     */
    TaskResponse getTaskById(Long id) throws ResourceNotFoundException;

    /**
     * Update an existing task
     * @param id Task ID to update
     * @param request Task update request with validation
     * @param updaterId ID of the user updating the task
     * @return Updated task response
     * @throws ResourceNotFoundException if task not found
     * @throws BadRequestException if request validation fails
     */
    TaskResponse updateTask(Long id, TaskRequest request, Long updaterId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Delete a task (soft delete)
     * @param id Task ID to delete
     * @param deleterId ID of the user deleting the task
     * @throws ResourceNotFoundException if task not found
     */
    void deleteTask(Long id, Long deleterId) throws ResourceNotFoundException;

    /**
     * Get all tasks with pagination and filtering
     * @param page Page number (0-based)
     * @param size Page size
     * @param status Optional status filter
     * @param priority Optional priority filter
     * @param assigneeId Optional assignee filter
     * @param projectId Optional project filter
     * @return Paginated task responses
     */
    PageResponse<TaskResponse> getTasks(int page, int size, String status, String priority,
                                       Long assigneeId, Long projectId);

    /**
     * Search tasks by title or description
     * @param query Search query
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated search results
     */
    PageResponse<TaskResponse> searchTasks(String query, int page, int size);

    /**
     * Update task status
     * @param id Task ID
     * @param status New status
     * @param updaterId ID of the user updating the status
     * @return Updated task response
     * @throws ResourceNotFoundException if task not found
     * @throws BadRequestException if status is invalid
     */
    TaskResponse updateTaskStatus(Long id, String status, Long updaterId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Assign task to a user
     * @param id Task ID
     * @param assigneeId ID of the user to assign the task to
     * @param assignerId ID of the user making the assignment
     * @return Updated task response
     * @throws ResourceNotFoundException if task or user not found
     * @throws BadRequestException if assignment is invalid
     */
    TaskResponse assignTask(Long id, Long assigneeId, Long assignerId)
            throws ResourceNotFoundException, BadRequestException;

    /**
     * Get tasks assigned to a specific user
     * @param assigneeId User ID
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated task responses
     */
    PageResponse<TaskResponse> getTasksAssignedToUser(Long assigneeId, int page, int size);

    /**
     * Get tasks created by a specific user
     * @param creatorId User ID
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated task responses
     */
    PageResponse<TaskResponse> getTasksCreatedByUser(Long creatorId, int page, int size);

    /**
     * Get overdue tasks
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated overdue task responses
     */
    PageResponse<TaskResponse> getOverdueTasks(int page, int size);

    /**
     * Get task statistics
     * @param userId Optional user ID for user-specific stats
     * @return Task statistics response
     */
    TaskStatsResponse getTaskStats(Long userId);

    /**
     * Validate task data
     * @param request Task request to validate
     * @throws BadRequestException if validation fails
     */
    void validateTask(TaskRequest request) throws BadRequestException;

    /**
     * Check if user has permission to modify task
     * @param taskId Task ID
     * @param userId User ID
     * @return true if user can modify the task
     * @throws ResourceNotFoundException if task not found
     */
    boolean canUserModifyTask(Long taskId, Long userId) throws ResourceNotFoundException;

    /**
     * Get tasks by project
     * @param projectId Project ID
     * @param page Page number (0-based)
     * @param size Page size
     * @return Paginated task responses for the project
     * @throws ResourceNotFoundException if project not found
     */
    PageResponse<TaskResponse> getTasksByProject(Long projectId, int page, int size)
            throws ResourceNotFoundException;

    /**
     * Bulk update task status
     * @param taskIds List of task IDs to update
     * @param status New status
     * @param updaterId ID of the user updating the tasks
     * @return Number of tasks updated
     * @throws BadRequestException if status is invalid
     */
    int bulkUpdateTaskStatus(List<Long> taskIds, String status, Long updaterId)
            throws BadRequestException;
}