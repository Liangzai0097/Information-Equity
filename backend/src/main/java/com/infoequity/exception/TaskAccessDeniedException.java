package com.infoequity.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.FORBIDDEN)
public class TaskAccessDeniedException extends ForbiddenException {

    public TaskAccessDeniedException(String message) {
        super(message);
    }

    public TaskAccessDeniedException(Long taskId) {
        super("Access denied to task with id: " + taskId);
    }

    public TaskAccessDeniedException(String message, Long taskId) {
        super(message + " for task with id: " + taskId);
    }
}