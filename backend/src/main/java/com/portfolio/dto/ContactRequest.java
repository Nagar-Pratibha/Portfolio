package com.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Incoming contact-form payload. {@code honeypot} must stay empty for real
 * humans; if a bot fills it, the message is flagged as spam.
 */
public record ContactRequest(
        @NotBlank(message = "Name is required.")
        @Size(max = 120, message = "Name is too long.")
        String name,

        @NotBlank(message = "Email is required.")
        @Email(message = "Please provide a valid email address.")
        @Size(max = 200, message = "Email is too long.")
        String email,

        @NotBlank(message = "Message is required.")
        @Size(min = 2, max = 5000, message = "Message must be between 2 and 5000 characters.")
        String message,

        String honeypot
) {
}
