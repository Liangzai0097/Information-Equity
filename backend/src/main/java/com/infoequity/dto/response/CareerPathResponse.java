package com.infoequity.dto.response;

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
public class CareerPathResponse {

    private String id;
    private String title;
    private String description;
    private String targetIndustry;
    private String targetPosition;
    
    @Builder.Default
    private List<StageResponse> timeline = new ArrayList<>();
    
    private Long createdBy;
    private LocalDateTime createdAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StageResponse {
        private String stage;
        private String time;
        
        @Builder.Default
        private List<String> goals = new ArrayList<>();
        
        @Builder.Default
        private List<ResourceItem> resources = new ArrayList<>();
        
        @Builder.Default
        private List<String> milestones = new ArrayList<>();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ResourceItem {
        private String title;
        private String url;
        private String type;
        private String description;
    }
}
