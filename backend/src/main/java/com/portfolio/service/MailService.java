package com.portfolio.service;

import com.portfolio.model.ContactMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 * Sends the owner an email notification when a genuine contact message arrives.
 * The {@link JavaMailSender} is injected via {@link ObjectProvider} so the app
 * still runs in development when no SMTP server is configured.
 */
@Service
public class MailService {

    private static final Logger log = LoggerFactory.getLogger(MailService.class);

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final String to;
    private final String from;

    public MailService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            @Value("${app.mail.to:}") String to,
            @Value("${app.mail.from:}") String from) {
        this.mailSenderProvider = mailSenderProvider;
        this.to = to;
        this.from = from;
    }

    @Async
    public void sendContactNotification(ContactMessage message) {
        JavaMailSender sender = mailSenderProvider.getIfAvailable();
        if (sender == null || !StringUtils.hasText(to)) {
            log.info("Mail not configured — skipping notification for message id={}", message.getId());
            return;
        }

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            if (StringUtils.hasText(from)) {
                mail.setFrom(from);
            }
            mail.setTo(to);
            mail.setReplyTo(message.getEmail());
            mail.setSubject("New portfolio contact from " + message.getName());
            mail.setText("""
                    You received a new message via your portfolio contact form.

                    Name:  %s
                    Email: %s

                    Message:
                    %s
                    """.formatted(message.getName(), message.getEmail(), message.getMessage()));
            sender.send(mail);
            log.info("Sent contact notification for message id={}", message.getId());
        } catch (Exception ex) {
            // Never let a mail failure break the request — the message is already persisted.
            log.error("Failed to send contact notification for message id={}", message.getId(), ex);
        }
    }
}
