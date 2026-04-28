package com.infoequity.constant;

public final class SecurityConstants {

    private SecurityConstants() {
    }

    public static final String JWT_HEADER = "Authorization";
    public static final String JWT_TOKEN_PREFIX = "Bearer ";
    public static final String JWT_CLAIM_EMAIL = "email";
    public static final String JWT_CLAIM_USER_ID = "userId";
    
    public static final String[] PUBLIC_ENDPOINTS = {
            "/api/auth/**",
            "/swagger-ui/**",
            "/swagger-ui.html",
            "/api-docs/**",
            "/v3/api-docs/**",
            "/actuator/health",
            "/actuator/info"
    };
}
