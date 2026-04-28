package com.infoequity.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserSummary {

    private Long id;
    private String name;
    private String username;
    private String email;
    private String studentId;
    private String school;
    private String avatarUrl;
}