package com.infoequity.controller;

import com.infoequity.dto.request.TaskRequest;
import com.infoequity.dto.response.ApiResponse;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.TaskResponse;
import com.infoequity.dto.response.TaskStatsResponse;
import com.infoequity.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Task", description = "Task management APIs")
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @Operation(summary = "Get paginated tasks with filtering", description = "Returns a paginated list of tasks with optional filtering by status, priority, assignee, and project")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Tasks retrieved successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<TaskResponse>>> getTasks(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") @Min(0) int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") @Min(1) @Max(100) int size,
            @Parameter(description = "Filter by task status") @RequestParam(required = false) String status,
            @Parameter(description = "Filter by task priority") @RequestParam(required = false) String priority,
            @Parameter(description = "Filter by assignee ID") @RequestParam(required = false) Long assigneeId,
            @Parameter(description = "Filter by project ID") @RequestParam(required = false) Long projectId) {

        PageResponse<TaskResponse> response = taskService.getTasks(page, size, status, priority, assigneeId, projectId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get task by ID", description = "Returns detailed information about a specific task")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task found"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Task not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskResponse>> getTaskById(
            @Parameter(description = "Task ID") @PathVariable Long id) {
        TaskResponse response = taskService.getTaskById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create new task", description = "Creates a new task with the provided information")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task created successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid input data"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @PostMapping
    public ResponseEntity<ApiResponse<TaskResponse>> createTask(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody TaskRequest request) {
        Long creatorId = extractUserId(userDetails);
        TaskResponse response = taskService.createTask(request, creatorId);
        return ResponseEntity.ok(ApiResponse.success("Task created successfully", response));
    }

    @Operation(summary = "Update task", description = "Updates an existing task with the provided information")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task updated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid input data"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Task not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskResponse>> updateTask(
            @AuthenticationPrincipal UserDetails userDetails,
            @Parameter(description = "Task ID") @PathVariable Long id,
            @Valid @RequestBody TaskRequest request) {
        Long updaterId = extractUserId(userDetails);
        TaskResponse response = taskService.updateTask(id, request, updaterId);
        return ResponseEntity.ok(ApiResponse.success("Task updated successfully", response));
    }

    @Operation(summary = "Delete task", description = "Performs a soft delete on the specified task")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task deleted successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Task not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTask(
            @AuthenticationPrincipal UserDetails userDetails,
            @Parameter(description = "Task ID") @PathVariable Long id) {
        Long deleterId = extractUserId(userDetails);
        taskService.deleteTask(id, deleterId);
        return ResponseEntity.ok(ApiResponse.success("Task deleted successfully"));
    }

    @Operation(summary = "Update task status", description = "Updates the status of a specific task")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task status updated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid status"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Task not found")
    })
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<TaskResponse>> updateTaskStatus(
            @AuthenticationPrincipal UserDetails userDetails,
            @Parameter(description = "Task ID") @PathVariable Long id,
            @Parameter(description = "New task status") @RequestParam String status) {
        Long updaterId = extractUserId(userDetails);
        TaskResponse response = taskService.updateTaskStatus(id, status, updaterId);
        return ResponseEntity.ok(ApiResponse.success("Task status updated successfully", response));
    }

    @Operation(summary = "Update task assignee", description = "Assigns a task to a specific user")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task assignee updated successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid assignee"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Task or user not found")
    })
    @PatchMapping("/{id}/assignee")
    public ResponseEntity<ApiResponse<TaskResponse>> updateTaskAssignee(
            @AuthenticationPrincipal UserDetails userDetails,
            @Parameter(description = "Task ID") @PathVariable Long id,
            @Parameter(description = "Assignee user ID") @RequestParam Long assigneeId) {
        Long assignerId = extractUserId(userDetails);
        TaskResponse response = taskService.assignTask(id, assigneeId, assignerId);
        return ResponseEntity.ok(ApiResponse.success("Task assignee updated successfully", response));
    }

    @Operation(summary = "Get task statistics", description = "Returns task statistics including counts by status and priority")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Task statistics retrieved successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<TaskStatsResponse>> getTaskStats(
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = extractUserId(userDetails);
        TaskStatsResponse response = taskService.getTaskStats(userId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    private Long extractUserId(UserDetails userDetails) {
        return Long.parseLong(userDetails.getUsername());
    }
}