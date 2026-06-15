package com.shortly.controller;

import com.shortly.model.Url;
import com.shortly.model.Visit;
import com.shortly.repository.UrlRepository;
import com.shortly.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    @Autowired
    private AnalyticsService analyticsService;

    @Autowired
    private UrlRepository urlRepository;

    @GetMapping("/{shortCode}")
    public ResponseEntity<?> getAnalytics(@PathVariable String shortCode, @AuthenticationPrincipal UserDetails userDetails) {
        Url url = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("URL not found"));

        if (!url.getUser().getEmail().equals(userDetails.getUsername())) {
             return ResponseEntity.status(403).body("Unauthorized to view analytics for this URL");
        }

        List<Visit> visits = analyticsService.getRecentVisits(url);
        return ResponseEntity.ok(visits);
    }
}
