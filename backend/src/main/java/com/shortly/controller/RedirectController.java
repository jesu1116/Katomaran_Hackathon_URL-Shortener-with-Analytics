package com.shortly.controller;

import com.shortly.model.Url;
import com.shortly.service.AnalyticsService;
import com.shortly.service.UrlService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import java.net.URI;

@RestController
public class RedirectController {
    @Autowired
    private UrlService urlService;

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/{shortCode}")
    public ResponseEntity<?> redirectToOriginal(@PathVariable String shortCode, HttpServletRequest request) {
        return urlService.getUrlByShortCode(shortCode)
                .<ResponseEntity<?>>map(url -> {
                    urlService.incrementClickCount(url);
                    analyticsService.recordVisit(url, request);
                    return ResponseEntity.status(HttpStatus.FOUND)
                            .location(URI.create(url.getOriginalUrl()))
                            .build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
