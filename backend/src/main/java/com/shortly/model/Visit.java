package com.shortly.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "visits")
public class Visit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "url_id")
    private Url url;

    private LocalDateTime timestamp;
    private String ipAddress;
    private String userAgent;
    private String deviceType;
    private String browser;

    public Visit() {}

    public Visit(Long id, Url url, LocalDateTime timestamp, String ipAddress, String userAgent, String deviceType, String browser) {
        this.id = id;
        this.url = url;
        this.timestamp = timestamp;
        this.ipAddress = ipAddress;
        this.userAgent = userAgent;
        this.deviceType = deviceType;
        this.browser = browser;
    }

    @PrePersist
    protected void onVisit() {
        timestamp = LocalDateTime.now();
    }

    public static VisitBuilder builder() {
        return new VisitBuilder();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Url getUrl() { return url; }
    public void setUrl(Url url) { this.url = url; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    public String getUserAgent() { return userAgent; }
    public void setUserAgent(String userAgent) { this.userAgent = userAgent; }
    public String getDeviceType() { return deviceType; }
    public void setDeviceType(String deviceType) { this.deviceType = deviceType; }
    public String getBrowser() { return browser; }
    public void setBrowser(String browser) { this.browser = browser; }

    public static class VisitBuilder {
        private Long id;
        private Url url;
        private LocalDateTime timestamp;
        private String ipAddress;
        private String userAgent;
        private String deviceType;
        private String browser;

        public VisitBuilder id(Long id) { this.id = id; return this; }
        public VisitBuilder url(Url url) { this.url = url; return this; }
        public VisitBuilder timestamp(LocalDateTime timestamp) { this.timestamp = timestamp; return this; }
        public VisitBuilder ipAddress(String ipAddress) { this.ipAddress = ipAddress; return this; }
        public VisitBuilder userAgent(String userAgent) { this.userAgent = userAgent; return this; }
        public VisitBuilder deviceType(String deviceType) { this.deviceType = deviceType; return this; }
        public VisitBuilder browser(String browser) { this.browser = browser; return this; }
        public Visit build() {
            return new Visit(id, url, timestamp, ipAddress, userAgent, deviceType, browser);
        }
    }
}
