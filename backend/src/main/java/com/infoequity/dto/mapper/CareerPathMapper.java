package com.infoequity.dto.mapper;

import com.infoequity.dto.response.CareerPathResponse;
import com.infoequity.entity.mongo.CareerPath;
import com.infoequity.entity.mongo.Stage;
import com.infoequity.entity.mongo.Resource;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface CareerPathMapper {

    CareerPathResponse toResponse(CareerPath careerPath);

    List<CareerPathResponse.StageResponse> toStageResponses(List<Stage> stages);

    CareerPathResponse.StageResponse toStageResponse(Stage stage);

    CareerPathResponse.ResourceItem toResourceItem(Resource resource);

    List<CareerPathResponse.ResourceItem> toResourceItems(List<Resource> resources);
}
