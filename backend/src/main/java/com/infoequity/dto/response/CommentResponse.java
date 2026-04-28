package com.infoequity.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommentResponse {

    private Long id;
    private Long experienceId;
    private String content;
    private Integer likesCount;
    private LocalDateTime createdAt;
    private Long authorId;
    private String authorStudentId;
    private String authorSchool;
    private String authorAvatarUrl;
}
