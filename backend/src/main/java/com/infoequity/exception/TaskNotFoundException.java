package com.infoequity.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class TaskNotFoundException extends ResourceNotFoundException {

    public TaskNotFoundException(String message) {
        super(message);
    }

    public TaskNotFoundException(Long taskId) {
        super("Task", "id", taskId);
    }

    public TaskNotFoundException(String fieldName, Object fieldValue) {
        super("Task", fieldName, fieldValue);
    }
}