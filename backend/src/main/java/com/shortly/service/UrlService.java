package com.shortly.service;

import com.shortly.model.Url;
import com.shortly.model.User;
import com.shortly.repository.UrlRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;
import java.util.List;
import java.util.Optional;

@Service
public class UrlService {
    @Autowired
    private UrlRepository urlRepository;

    private static final String CHARACTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final int CODE_LENGTH = 6;
    private final SecureRandom random = new SecureRandom();

    public Url shortenUrl(String originalUrl, String customAlias, User user) {
        String shortCode = (customAlias != null && !customAlias.isEmpty()) ? customAlias : generateUniqueShortCode();

        if (urlRepository.existsByShortCode(shortCode)) {
            if (customAlias != null && !customAlias.isEmpty()) {
                throw new RuntimeException("Custom alias already exists");
            }
            shortCode = generateUniqueShortCode();
        }

        Url url = Url.builder()
                .originalUrl(originalUrl)
                .shortCode(shortCode)
                .customAlias(customAlias)
                .user(user)
                .build();

        return urlRepository.save(url);
    }

    private String generateUniqueShortCode() {
        String code;
        do {
            StringBuilder sb = new StringBuilder(CODE_LENGTH);
            for (int i = 0; i < CODE_LENGTH; i++) {
                sb.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
            }
            code = sb.toString();
        } while (urlRepository.existsByShortCode(code));
        return code;
    }

    public Optional<Url> getUrlByShortCode(String shortCode) {
        return urlRepository.findByShortCode(shortCode);
    }

    public List<Url> getUrlsByUser(User user) {
        return urlRepository.findByUser(user);
    }

    public void incrementClickCount(Url url) {
        url.setClickCount(url.getClickCount() + 1);
        urlRepository.save(url);
    }

    public void deleteUrl(Long id, User user) {
        Url url = urlRepository.findById(id).orElseThrow(() -> new RuntimeException("URL not found"));
        if (!url.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized to delete this URL");
        }
        urlRepository.delete(url);
    }
}
