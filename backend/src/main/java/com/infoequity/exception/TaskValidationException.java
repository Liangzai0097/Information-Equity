package com.infoequity.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class TaskValidationException extends BadRequestException {

    public TaskValidationException(String message) {
        super(message);
    }

    public TaskValidationException(String field, String message) {
        super(String.format("Validation error in field '%s': %s", field, message));
    }

    public TaskValidationException(Long taskId, String message) {
        super(String.format("Validation failed for task with id %d: %s", taskId, message));
    }
}