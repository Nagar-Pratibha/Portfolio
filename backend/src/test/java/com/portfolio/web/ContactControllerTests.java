package com.portfolio.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.portfolio.model.ContactMessage;
import com.portfolio.repository.ContactMessageRepository;
import com.portfolio.service.MailService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/** Regression tests for the existing contact form API, now on the Flyway-managed schema. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class ContactControllerTests {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ContactMessageRepository repository;

    /** Replaced with a mock so no email is attempted and calls can be verified. */
    @MockitoBean
    private MailService mailService;

    @Test
    void acceptsValidMessagePersistsItAndNotifiesOwner() throws Exception {
        mvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "  Ada  ", "email": "ada@example.com", "message": "Hello there!"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.status").value("received"));

        List<ContactMessage> saved = repository.findAll();
        assertThat(saved).hasSize(1);
        assertThat(saved.getFirst().getName()).isEqualTo("Ada"); // trimmed
        assertThat(saved.getFirst().isSpam()).isFalse();
        assertThat(saved.getFirst().getSubmittedAt()).isNotNull();
        verify(mailService).sendContactNotification(any(ContactMessage.class));
    }

    @Test
    void rejectsInvalidPayloadWithFieldErrors() throws Exception {
        mvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "", "email": "not-an-email", "message": ""}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Please correct the highlighted fields."))
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.email").value("Please provide a valid email address."))
                .andExpect(jsonPath("$.fieldErrors.message").exists());

        assertThat(repository.count()).isZero();
        verify(mailService, never()).sendContactNotification(any());
    }

    @Test
    void storesHoneypotSubmissionAsSpamWithoutEmail() throws Exception {
        mvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "Bot", "email": "bot@example.com", "message": "Buy now", "honeypot": "gotcha"}
                                """))
                // Bots get the same success response, so they can't tell they were caught.
                .andExpect(status().isCreated());

        assertThat(repository.findAll()).singleElement()
                .satisfies(m -> assertThat(m.isSpam()).isTrue());
        verify(mailService, never()).sendContactNotification(any());
    }

    @Test
    void contactMessagesAreNotPubliclyListable() throws Exception {
        mvc.perform(get("/api/contact"))
                .andExpect(status().isMethodNotAllowed());
    }
}
