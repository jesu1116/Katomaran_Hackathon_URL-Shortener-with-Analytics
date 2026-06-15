package com.shortly.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "urls")
public class Url {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1024)
    private String originalUrl;

    @Column(nullable = false, unique = true)
    private String shortCode;

    private String customAlias;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private LocalDateTime createdAt;
    private LocalDateTime expiresAt;

    private long clickCount = 0;

    public Url() {}

    public Url(Long id, String originalUrl, String shortCode, String customAlias, User user, LocalDateTime createdAt, LocalDateTime expiresAt, long clickCount) {
        this.id = id;
        this.originalUrl = originalUrl;
        this.shortCode = shortCode;
        this.customAlias = customAlias;
        this.user = user;
        this.createdAt = createdAt;
        this.expiresAt = expiresAt;
        this.clickCount = clickCount;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public static UrlBuilder builder() {
        return new UrlBuilder();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getOriginalUrl() { return originalUrl; }
    public void setOriginalUrl(String originalUrl) { this.originalUrl = originalUrl; }
    public String getShortCode() { return shortCode; }
    public void setShortCode(String shortCode) { this.shortCode = shortCode; }
    public String getCustomAlias() { return customAlias; }
    public void setCustomAlias(String customAlias) { this.customAlias = customAlias; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getExpiresAt() { return expiresAt; }
    public void setExpiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; }
    public long getClickCount() { return clickCount; }
    public void setClickCount(long clickCount) { this.clickCount = clickCount; }

    public static class UrlBuilder {
        private Long id;
        private String originalUrl;
        private String shortCode;
        private String customAlias;
        private User user;
        private LocalDateTime createdAt;
        private LocalDateTime expiresAt;
        private long clickCount = 0;

        public UrlBuilder id(Long id) { this.id = id; return this; }
        public UrlBuilder originalUrl(String originalUrl) { this.originalUrl = originalUrl; return this; }
        public UrlBuilder shortCode(String shortCode) { this.shortCode = shortCode; return this; }
        public UrlBuilder customAlias(String customAlias) { this.customAlias = customAlias; return this; }
        public UrlBuilder user(User user) { this.user = user; return this; }
        public UrlBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public UrlBuilder expiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; return this; }
        public UrlBuilder clickCount(long clickCount) { this.clickCount = clickCount; return this; }
        public Url build() {
            return new Url(id, originalUrl, shortCode, customAlias, user, createdAt, expiresAt, clickCount);
        }
    }
}
