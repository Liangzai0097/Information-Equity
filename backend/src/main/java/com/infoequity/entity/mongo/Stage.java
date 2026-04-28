package com.infoequity.entity.mongo;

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
public class Stage {

    private String stage;
    private String time;
    
    @Builder.Default
    private List<String> goals = new ArrayList<>();
    
    @Builder.Default
    private List<Resource> resources = new ArrayList<>();
    
    @Builder.Default
    private List<String> milestones = new ArrayList<>();
}
