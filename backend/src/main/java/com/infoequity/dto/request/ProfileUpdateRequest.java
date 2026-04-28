package com.infoequity.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileUpdateRequest {

    @Size(max = 100, message = "School name must not exceed 100 characters")
    private String school;

    @Size(max = 100, message = "Major name must not exceed 100 characters")
    private String major;

    @Min(value = 1, message = "Grade must be at least 1")
    @Max(value = 6, message = "Grade must not exceed 6")
    private Integer grade;

    @Builder.Default
    private List<String> interests = new ArrayList<>();

    @Builder.Default
    private List<String> skills = new ArrayList<>();

    @Size(max = 500, message = "Avatar URL must not exceed 500 characters")
    private String avatarUrl;
}
