package com.shortly.service;

import com.shortly.model.Url;
import com.shortly.model.Visit;
import com.shortly.repository.VisitRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AnalyticsService {
    @Autowired
    private VisitRepository visitRepository;

    public void recordVisit(Url url, HttpServletRequest request) {
        String userAgent = request.getHeader("User-Agent");
        String ipAddress = request.getRemoteAddr();

        // Simple device type detection
        String deviceType = "Desktop";
        if (userAgent != null) {
            String ua = userAgent.toLowerCase();
            if (ua.contains("mobile") || ua.contains("android") || ua.contains("iphone")) {
                deviceType = "Mobile";
            } else if (ua.contains("tablet") || ua.contains("ipad")) {
                deviceType = "Tablet";
            }
        }

        // Simple browser detection
        String browser = "Other";
        if (userAgent != null) {
            String ua = userAgent.toLowerCase();
            if (ua.contains("chrome")) browser = "Chrome";
            else if (ua.contains("firefox")) browser = "Firefox";
            else if (ua.contains("safari")) browser = "Safari";
            else if (ua.contains("edge")) browser = "Edge";
        }

        Visit visit = Visit.builder()
                .url(url)
                .ipAddress(ipAddress)
                .userAgent(userAgent)
                .deviceType(deviceType)
                .browser(browser)
                .build();

        visitRepository.save(visit);
    }

    public List<Visit> getRecentVisits(Url url) {
        return visitRepository.findByUrlOrderByTimestampDesc(url);
    }
}
