package com.infoequity.entity.mongo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.TextIndexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "skills")
public class Skill {

    @Id
    private String id;

    private String category;

    @TextIndexed(weight = 3)
    private String title;

    @TextIndexed
    private String description;

    private Integer importance;

    private Integer difficulty;

    @Builder.Default
    private List<String> prerequisites = new ArrayList<>();

    private Resource resources;

    @Builder.Default
    private List<String> relatedSkills = new ArrayList<>();

    @Builder.Default
    private List<String> jobs = new ArrayList<>();

    @CreatedDate
    private LocalDateTime createdAt;
}
