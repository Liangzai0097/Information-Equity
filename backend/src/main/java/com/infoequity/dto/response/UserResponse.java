package com.infoequity.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {

    private Long id;
    private String studentId;
    private String email;
    private String school;
    private String major;
    private Integer grade;
    private java.util.List<String> interests;
    private java.util.List<String> skills;
    private String avatarUrl;
}
