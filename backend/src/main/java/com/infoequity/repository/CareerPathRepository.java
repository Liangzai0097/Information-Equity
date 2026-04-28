package com.infoequity.repository;

import com.infoequity.entity.mongo.CareerPath;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CareerPathRepository extends MongoRepository<CareerPath, String> {

    List<CareerPath> findByTargetIndustry(String targetIndustry);

    List<CareerPath> findByTargetPosition(String targetPosition);

    List<CareerPath> findByCreatedBy(Long createdBy);
}
