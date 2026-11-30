package com.devflow.security;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;

import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.NimbusReactiveJwtDecoder;
import org.springframework.security.oauth2.jwt.ReactiveJwtDecoder;

import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

import org.springframework.security.web.server.SecurityWebFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import reactor.core.publisher.Mono;

@Configuration
@EnableWebFluxSecurity
public class GatewaySecurityConfig {

    // =====================================================
    // SECURITY
    // =====================================================

    @Bean
    public SecurityWebFilterChain securityWebFilterChain(
            ServerHttpSecurity http) {

        return http
                .csrf(csrf -> csrf.disable())

                .cors(cors -> cors.configurationSource(
                        corsConfigurationSource()
                ))

                .authorizeExchange(exchange -> exchange

                        // Allow browser CORS preflight
                        .pathMatchers(HttpMethod.OPTIONS, "/**")
                        .permitAll()

                        // Auth login/register
                        .pathMatchers("/auth-service/auth/**")
                        .permitAll()

                        // ==============================
                        // EMPLOYEE SERVICE
                        // ==============================

                        .pathMatchers(
                                HttpMethod.GET,
                                "/employee-service/employees/**")
                        .hasAnyRole("ADMIN", "EMPLOYEE")

                        .pathMatchers(
                                HttpMethod.POST,
                                "/employee-service/employees/**")
                        .hasRole("ADMIN")

                        .pathMatchers(
                                HttpMethod.PUT,
                                "/employee-service/employees/**")
                        .hasRole("ADMIN")

                        .pathMatchers(
                                HttpMethod.DELETE,
                                "/employee-service/employees/**")
                        .hasRole("ADMIN")

                        // ==============================
                        // TASK SERVICE
                        // ==============================

                        .pathMatchers(
                                HttpMethod.GET,
                                "/task-service/tasks/**")
                        .hasAnyRole("ADMIN", "EMPLOYEE")

                        .pathMatchers(
                                HttpMethod.POST,
                                "/task-service/tasks/**")
                        .hasRole("ADMIN")

                        .pathMatchers(
                                HttpMethod.PUT,
                                "/task-service/tasks/**")
                        .hasAnyRole("ADMIN", "EMPLOYEE")

                        .pathMatchers(
                                HttpMethod.DELETE,
                                "/task-service/tasks/**")
                        .hasRole("ADMIN")

                        // Everything else
                        .anyExchange()
                        .authenticated()
                )

                .oauth2ResourceServer(oauth2 ->
                        oauth2.jwt(jwt ->
                                jwt.jwtAuthenticationConverter(
                                        jwtAuthenticationConverter()
                                )
                        )
                )

                .build();
    }

    // =====================================================
    // CORS CONFIGURATION
    // =====================================================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config =
                new CorsConfiguration();

        config.setAllowedOrigins(
                List.of("http://localhost:5173")
        );

        config.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "OPTIONS"
                )
        );

        config.setAllowedHeaders(
                List.of(
                        "Authorization",
                        "Content-Type",
                        "Accept"
                )
        );

        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",
                config
        );

        return source;
    }

    // =====================================================
    // JWT DECODER
    // =====================================================

    @Bean
    public ReactiveJwtDecoder jwtDecoder() {

        String secret =
                "DevFlowJWTSecretKey2026SecureAuth123456";

        SecretKey secretKey =
                new SecretKeySpec(
                        secret.getBytes(),
                        "HmacSHA256"
                );

        return NimbusReactiveJwtDecoder
                .withSecretKey(secretKey)
                .build();
    }

    // =====================================================
    // JWT ROLE CONVERTER
    // =====================================================

    private Converter<Jwt, Mono<AbstractAuthenticationToken>>
    jwtAuthenticationConverter() {

        JwtGrantedAuthoritiesConverter converter =
                new JwtGrantedAuthoritiesConverter();

        converter.setAuthoritiesClaimName("role");

        converter.setAuthorityPrefix("ROLE_");

        return jwt -> {

            var authorities =
                    converter.convert(jwt);

            return Mono.just(
                    new JwtAuthenticationToken(
                            jwt,
                            authorities
                    )
            );
        };
    }
}