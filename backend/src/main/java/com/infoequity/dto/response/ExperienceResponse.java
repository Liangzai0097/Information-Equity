package com.infoequity.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExperienceResponse {

    private Long id;
    private String type;
    private String company;
    private String position;
    private String content;
    private List<String> tags;
    private List<String> images;
    private Boolean isAnonymous;
    private String verificationStatus;
    private Integer likesCount;
    private Integer commentsCount;
    private Integer viewsCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long authorId;
    private String authorStudentId;
    private String authorSchool;
    private String authorMajor;
    private String authorAvatarUrl;
}
