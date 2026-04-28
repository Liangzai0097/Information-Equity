package com.infoequity.dto.mapper;

import com.infoequity.dto.response.SkillResponse;
import com.infoequity.entity.mongo.Skill;
import org.mapstruct.Mapper;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface SkillMapper {

    SkillResponse toResponse(Skill skill);
}
