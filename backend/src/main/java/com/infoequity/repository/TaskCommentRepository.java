package com.infoequity.repository;

import com.infoequity.entity.postgres.TaskComment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskCommentRepository extends JpaRepository<TaskComment, Long> {

    Page<TaskComment> findByTaskIdOrderByCreatedAtDesc(Long taskId, Pageable pageable);

    List<TaskComment> findByTaskId(Long taskId);

    Page<TaskComment> findByAuthorIdOrderByCreatedAtDesc(Long authorId, Pageable pageable);

    @Query("SELECT tc FROM TaskComment tc ORDER BY tc.createdAt DESC")
    Page<TaskComment> findRecentComments(Pageable pageable);

    long countByTaskId(Long taskId);

    void deleteByTaskId(Long taskId);

    boolean existsByIdAndAuthorId(Long commentId, Long authorId);
}