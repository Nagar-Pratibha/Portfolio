package com.portfolio.service;

import com.portfolio.dto.ContactRequest;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/**
 * Lightweight, dependency-free spam heuristic. Flags a message when any of a
 * few cheap signals fire — no external service required.
 */
@Component
public class SpamDetector {

    private static final Pattern URL = Pattern.compile("https?://|www\\.", Pattern.CASE_INSENSITIVE);
    private static final int MAX_LINKS = 3;
    private static final List<String> BLOCKLIST = List.of(
            "viagra", "casino", "bitcoin", "crypto giveaway", "seo services",
            "loan offer", "make money fast", "click here to win"
    );

    /** @return true if the request looks like spam and should be flagged. */
    public boolean isSpam(ContactRequest request) {
        // 1. Honeypot field filled in — only bots do this.
        if (StringUtils.hasText(request.honeypot())) {
            return true;
        }

        String message = request.message() == null ? "" : request.message();
        String haystack = (request.name() + " " + message).toLowerCase();

        // 2. Too many links.
        if (countLinks(message) > MAX_LINKS) {
            return true;
        }

        // 3. Blocklisted keywords.
        for (String term : BLOCKLIST) {
            if (haystack.contains(term)) {
                return true;
            }
        }

        return false;
    }

    private int countLinks(String text) {
        var matcher = URL.matcher(text);
        int count = 0;
        while (matcher.find()) {
            count++;
        }
        return count;
    }
}
