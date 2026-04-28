package com.infoequity.repository;

import com.infoequity.entity.postgres.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    // Find tasks by status
    List<Task> findByStatus(String status);

    Page<Task> findByStatus(String status, Pageable pageable);

    // Find tasks by priority
    List<Task> findByPriority(String priority);

    Page<Task> findByPriority(String priority, Pageable pageable);

    // Find tasks by assignee
    List<Task> findByAssigneeId(Long assigneeId);

    Page<Task> findByAssigneeId(Long assigneeId, Pageable pageable);

    // Find tasks by reporter
    List<Task> findByReporterId(Long reporterId);

    Page<Task> findByReporterId(Long reporterId, Pageable pageable);

    // Find tasks by status and priority
    List<Task> findByStatusAndPriority(String status, String priority);

    Page<Task> findByStatusAndPriority(String status, String priority, Pageable pageable);

    // Find tasks by assignee and status
    List<Task> findByAssigneeIdAndStatus(Long assigneeId, String status);

    Page<Task> findByAssigneeIdAndStatus(Long assigneeId, String status, Pageable pageable);

    // Find overdue tasks
    @Query("SELECT t FROM Task t WHERE t.dueDate < :currentDate AND t.status NOT IN ('COMPLETED', 'CLOSED')")
    List<Task> findOverdueTasks(@Param("currentDate") LocalDateTime currentDate);

    @Query("SELECT t FROM Task t WHERE t.dueDate < :currentDate AND t.status NOT IN ('COMPLETED', 'CLOSED')")
    Page<Task> findOverdueTasks(@Param("currentDate") LocalDateTime currentDate, Pageable pageable);

    // Find tasks by due date range
    List<Task> findByDueDateBetween(LocalDateTime startDate, LocalDateTime endDate);

    Page<Task> findByDueDateBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find tasks created within a date range
    List<Task> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);

    Page<Task> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find tasks with full-text search on title and description
    @Query("SELECT t FROM Task t WHERE " +
           "LOWER(t.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Task> findByFullTextSearch(@Param("searchTerm") String searchTerm);

    @Query("SELECT t FROM Task t WHERE " +
           "LOWER(t.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    Page<Task> findByFullTextSearch(@Param("searchTerm") String searchTerm, Pageable pageable);

    // Find active tasks (not soft deleted)
    List<Task> findByDeletedFalse();

    Page<Task> findByDeletedFalse(Pageable pageable);

    // Find tasks by status and active
    List<Task> findByStatusAndDeletedFalse(String status);

    Page<Task> findByStatusAndDeletedFalse(String status, Pageable pageable);

    // Find tasks by assignee and active
    List<Task> findByAssigneeIdAndDeletedFalse(Long assigneeId);

    Page<Task> findByAssigneeIdAndDeletedFalse(Long assigneeId, Pageable pageable);

    // Check if task exists by title (for validation)
    boolean existsByTitle(String title);

    // Find task by title and active
    Optional<Task> findByTitleAndDeletedFalse(String title);

    // Custom query for complex filtering
    @Query("SELECT t FROM Task t WHERE " +
           "(:status IS NULL OR t.status = :status) AND " +
           "(:priority IS NULL OR t.priority = :priority) AND " +
           "(:assigneeId IS NULL OR t.assigneeId = :assigneeId) AND " +
           "(:reporterId IS NULL OR t.reporterId = :reporterId) AND " +
           "(:projectId IS NULL OR t.projectId = :projectId) AND " +
           "t.deleted = false")
    Page<Task> findWithFilters(@Param("status") String status,
                              @Param("priority") String priority,
                              @Param("assigneeId") Long assigneeId,
                              @Param("reporterId") Long reporterId,
                              @Param("projectId") Long projectId,
                              Pageable pageable);

    // Soft delete functionality - update deleted flag
    @Query("UPDATE Task t SET t.deleted = true, t.deletedAt = :deletedAt WHERE t.id = :taskId")
    void softDelete(@Param("taskId") Long taskId, @Param("deletedAt") LocalDateTime deletedAt);

    // Find tasks by project
    List<Task> findByProjectId(Long projectId);

    Page<Task> findByProjectId(Long projectId, Pageable pageable);

    // Find tasks by project and active
    List<Task> findByProjectIdAndDeletedFalse(Long projectId);

    Page<Task> findByProjectIdAndDeletedFalse(Long projectId, Pageable pageable);

    // Count tasks by status
    long countByStatus(String status);

    // Count active tasks
    long countByDeletedFalse();

    // Count overdue tasks for a specific assignee
    @Query("SELECT COUNT(t) FROM Task t WHERE t.assigneeId = :assigneeId AND t.dueDate < :currentDate AND t.status NOT IN ('COMPLETED', 'CLOSED') AND t.deleted = false")
    long countOverdueTasksByAssignee(@Param("assigneeId") Long assigneeId, @Param("currentDate") LocalDateTime currentDate);
}