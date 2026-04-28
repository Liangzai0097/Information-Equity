package com.infoequity.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskRequest {

    @NotBlank(message = "Task title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;

    @Size(max = 5000, message = "Description must not exceed 5000 characters")
    private String description;

    @Size(max = 50, message = "Status must not exceed 50 characters")
    private String status;

    @Size(max = 50, message = "Priority must not exceed 50 characters")
    private String priority;

    private Long assigneeId;

    private Long projectId;

    private LocalDateTime dueDate;

    @Size(max = 50, message = "Category must not exceed 50 characters")
    private String category;

    private Integer estimatedHours;

    @Builder.Default
    private List<String> tags = new ArrayList<>();

    @Builder.Default
    private Boolean deleted = false;
}