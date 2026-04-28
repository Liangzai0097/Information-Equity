package com.infoequity.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class InvalidTaskStateException extends BadRequestException {

    public InvalidTaskStateException(String message) {
        super(message);
    }

    public InvalidTaskStateException(String currentState, String targetState) {
        super(String.format("Invalid state transition from '%s' to '%s'", currentState, targetState));
    }

    public InvalidTaskStateException(Long taskId, String message) {
        super(String.format("Invalid state for task with id %d: %s", taskId, message));
    }
}