package com.infoequity.constant;

public final class ApiConstants {

    private ApiConstants() {
    }

    public static final String API_PREFIX = "/api";
    
    public static final String AUTH_BASE = "/api/auth";
    public static final String AUTH_LOGIN = "/api/auth/login";
    public static final String AUTH_REGISTER = "/api/auth/register";
    public static final String AUTH_ME = "/api/auth/me";
    
    public static final String USER_BASE = "/api/users";
    public static final String USER_PROFILE = "/api/users/profile";
    
    public static final String EXPERIENCE_BASE = "/api/experiences";
    public static final String SKILL_BASE = "/api/skills";
    public static final String COMMENT_BASE = "/api/comments";
}
