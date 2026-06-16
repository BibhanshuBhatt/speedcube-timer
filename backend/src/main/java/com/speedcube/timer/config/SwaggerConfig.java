package com.speedcube.timer.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("SpeedCube Timer API")
                        .version("1.0.0")
                        .description("REST API for the SpeedCube Timer application")
                        .contact(new Contact().name("SpeedCube Timer").url("https://speedcube-timer.vercel.app")));
    }
}
