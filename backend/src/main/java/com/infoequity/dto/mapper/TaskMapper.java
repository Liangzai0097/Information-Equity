package com.infoequity.dto.mapper;

import com.infoequity.dto.request.TaskRequest;
import com.infoequity.dto.response.TaskResponse;
import com.infoequity.dto.response.TaskSummary;
import com.infoequity.dto.response.UserSummary;
import com.infoequity.entity.postgres.Task;
import com.infoequity.entity.postgres.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface TaskMapper {

    @Mapping(target = "assigneeId", source = "assignee.id")
    @Mapping(target = "assigneeName", source = "assignee.email")
    @Mapping(target = "reporterId", source = "reporter.id")
    @Mapping(target = "reporterName", source = "reporter.email")
    @Mapping(target = "projectName", expression = "java(task.getProjectId() != null ? \"Project \" + task.getProjectId() : null)")
    TaskResponse toResponse(Task task);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "assignee", ignore = true)
    @Mapping(target = "reporter", ignore = true)
    Task toEntity(TaskRequest request);

    @Mapping(target = "id", source = "user.id")
    @Mapping(target = "name", source = "user.email")
    @Mapping(target = "email", source = "user.email")
    @Mapping(target = "studentId", source = "user.studentId")
    @Mapping(target = "school", source = "user.school")
    @Mapping(target = "avatarUrl", source = "user.avatarUrl")
    UserSummary toUserSummary(User user);

    @Mapping(target = "assigneeName", source = "assignee.email")
    TaskSummary toTaskSummary(Task task);
}