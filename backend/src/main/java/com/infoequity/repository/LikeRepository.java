package com.infoequity.repository;

import com.infoequity.entity.postgres.Like;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LikeRepository extends JpaRepository<Like, Long> {

    Optional<Like> findByUserIdAndExperienceId(Long userId, Long experienceId);

    boolean existsByUserIdAndExperienceId(Long userId, Long experienceId);

    long countByExperienceId(Long experienceId);

    void deleteByExperienceId(Long experienceId);
}
