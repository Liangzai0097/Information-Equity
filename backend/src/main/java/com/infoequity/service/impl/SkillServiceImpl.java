package com.infoequity.service.impl;

import com.infoequity.dto.request.SkillFilterRequest;
import com.infoequity.dto.response.PageResponse;
import com.infoequity.dto.response.SkillResponse;
import com.infoequity.dto.mapper.SkillMapper;
import com.infoequity.entity.mongo.Skill;
import com.infoequity.exception.ResourceNotFoundException;
import com.infoequity.repository.SkillRepository;
import com.infoequity.service.SkillService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.TextCriteria;
import org.springframework.data.mongodb.core.query.TextQuery;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class SkillServiceImpl implements SkillService {

    private final SkillRepository skillRepository;
    private final SkillMapper skillMapper;
    private final MongoTemplate mongoTemplate;

    @Override
    public PageResponse<SkillResponse> getSkills(SkillFilterRequest filter) {
        Query query = new Query();

        if (filter.getCategory() != null && !filter.getCategory().isEmpty()) {
            query.addCriteria(Criteria.where("category").is(filter.getCategory()));
        }
        if (filter.getDifficulty() != null) {
            query.addCriteria(Criteria.where("difficulty").is(filter.getDifficulty()));
        }
        if (filter.getImportance() != null) {
            query.addCriteria(Criteria.where("importance").is(filter.getImportance()));
        }

        long totalElements = mongoTemplate.count(query, Skill.class);

        Pageable pageable = PageRequest.of(filter.getPage(), filter.getSize(), Sort.by("title").ascending());
        query.with(pageable);

        List<Skill> skills = mongoTemplate.find(query, Skill.class);
        List<SkillResponse> content = skills.stream()
                .map(skillMapper::toResponse)
                .collect(Collectors.toList());

        return PageResponse.of(content, filter.getPage(), filter.getSize(), totalElements);
    }

    @Override
    public SkillResponse getSkillById(String id) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill", "id", id));
        return skillMapper.toResponse(skill);
    }

    @Override
    @Cacheable(value = "skill-categories", unless = "#result == null || #result.isEmpty()")
    public List<String> getCategories() {
        return mongoTemplate.query(Skill.class)
                .distinct("category")
                .as(String.class)
                .all();
    }

    @Override
    public PageResponse<SkillResponse> searchSkills(String query, int page, int size) {
        TextCriteria textCriteria = TextCriteria.forDefaultLanguage().matchingAny(query);
        Query textQuery = TextQuery.queryText(textCriteria)
                .sortByScore()
                .with(PageRequest.of(page, size));

        long totalElements = mongoTemplate.count(textQuery, Skill.class);
        List<Skill> skills = mongoTemplate.find(textQuery, Skill.class);

        List<SkillResponse> content = skills.stream()
                .map(skillMapper::toResponse)
                .collect(Collectors.toList());

        return PageResponse.of(content, page, size, totalElements);
    }
}
