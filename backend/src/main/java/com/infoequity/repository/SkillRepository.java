package com.infoequity.repository;

import com.infoequity.entity.mongo.Skill;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillRepository extends MongoRepository<Skill, String> {

    List<Skill> findByCategory(String category);

    List<Skill> findByDifficulty(Integer difficulty);

    List<Skill> findByTitleContaining(String title);
}
