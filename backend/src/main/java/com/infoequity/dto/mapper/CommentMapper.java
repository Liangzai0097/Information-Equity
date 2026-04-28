package com.infoequity.dto.mapper;

import com.infoequity.dto.response.CommentResponse;
import com.infoequity.entity.postgres.Comment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface CommentMapper {

    @Mapping(target = "authorId", source = "user.id")
    @Mapping(target = "authorStudentId", source = "user.studentId")
    @Mapping(target = "authorSchool", source = "user.school")
    @Mapping(target = "authorAvatarUrl", source = "user.avatarUrl")
    CommentResponse toResponse(Comment comment);
}
