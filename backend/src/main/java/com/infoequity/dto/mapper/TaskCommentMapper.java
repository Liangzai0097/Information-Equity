package com.infoequity.dto.mapper;

import com.infoequity.dto.request.TaskCommentRequest;
import com.infoequity.dto.response.TaskCommentResponse;
import com.infoequity.entity.postgres.TaskComment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface TaskCommentMapper {

    @Mapping(target = "taskId", source = "task.id")
    TaskCommentResponse toResponse(TaskComment taskComment);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "task", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "likesCount", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "deletedAt", ignore = true)
    TaskComment toEntity(TaskCommentRequest request);
}