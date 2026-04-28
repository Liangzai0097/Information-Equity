package com.infoequity.repository;

import com.infoequity.entity.postgres.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByExperienceId(Long experienceId);

    List<Comment> findByUserId(Long userId);

    void deleteByExperienceId(Long experienceId);
}
