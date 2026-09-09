package com.portfolio.service;

import com.portfolio.dto.ContactRequest;
import com.portfolio.model.ContactMessage;
import com.portfolio.repository.ContactMessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);

    private final ContactMessageRepository repository;
    private final SpamDetector spamDetector;
    private final MailService mailService;

    public ContactService(
            ContactMessageRepository repository,
            SpamDetector spamDetector,
            MailService mailService) {
        this.repository = repository;
        this.spamDetector = spamDetector;
        this.mailService = mailService;
    }

    /**
     * Persists a contact message, flagging spam via {@link SpamDetector}, and
     * emails the owner for genuine (non-spam) messages.
     */
    @Transactional
    public ContactMessage submit(ContactRequest request) {
        boolean spam = spamDetector.isSpam(request);

        ContactMessage saved = repository.save(new ContactMessage(
                request.name().trim(),
                request.email().trim(),
                request.message().trim(),
                spam));

        if (spam) {
            log.info("Stored contact message id={} flagged as spam; no email sent.", saved.getId());
        } else {
            mailService.sendContactNotification(saved);
        }
        return saved;
    }

    @Transactional(readOnly = true)
    public List<ContactMessage> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "submittedAt"));
    }
}
