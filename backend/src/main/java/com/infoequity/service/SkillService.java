package com.infoequity.service;

import com.infoequity.dto.request.SkillFilterRequest;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.SkillResponse;

import java.util.List;

public interface SkillService {

    PageResponse<SkillResponse> getSkills(SkillFilterRequest filter);

    SkillResponse getSkillById(String id);

    List<String> getCategories();

    PageResponse<SkillResponse> searchSkills(String query, int page, int size);
}
