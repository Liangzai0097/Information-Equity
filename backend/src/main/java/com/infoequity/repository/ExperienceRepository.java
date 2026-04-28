package com.infoequity.repository;

import com.infoequity.entity.postgres.Experience;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    List<Experience> findByUserId(Long userId);

    List<Experience> findByType(String type);

    Page<Experience> findByType(String type, Pageable pageable);

    List<Experience> findByTagsContaining(String tag);

    List<Experience> findTop10ByOrderByLikesCountDesc();
}
