package com.infoequity.entity.mongo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "career_paths")
public class CareerPath {

    @Id
    private String id;

    private String title;

    private String description;

    private String targetIndustry;

    private String targetPosition;

    @Builder.Default
    private List<Stage> timeline = new ArrayList<>();

    private Long createdBy;

    @CreatedDate
    private LocalDateTime createdAt;
}
