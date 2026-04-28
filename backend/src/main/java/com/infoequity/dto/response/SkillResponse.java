package com.infoequity.dto.response;

import com.infoequity.entity.mongo.Resource;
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
public class SkillResponse {

    private String id;
    private String category;
    private String title;
    private String description;
    private Integer importance;
    private Integer difficulty;
    private List<String> prerequisites;
    private Resource resources;
    private List<String> relatedSkills;
    private List<String> jobs;
    private LocalDateTime createdAt;
}
