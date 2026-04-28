package com.infoequity.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SkillFilterRequest {

    private String category;

    @Min(value = 1, message = "Difficulty must be at least 1")
    @Max(value = 5, message = "Difficulty must not exceed 5")
    private Integer difficulty;

    @Min(value = 1, message = "Importance must be at least 1")
    @Max(value = 5, message = "Importance must not exceed 5")
    private Integer importance;

    private String search;

    @Builder.Default
    @Min(value = 0, message = "Page number must not be negative")
    private Integer page = 0;

    @Builder.Default
    @Min(value = 1, message = "Page size must be at least 1")
    @Max(value = 100, message = "Page size must not exceed 100")
    private Integer size = 20;
}
