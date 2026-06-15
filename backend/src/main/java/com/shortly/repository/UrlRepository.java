package com.shortly.repository;

import com.shortly.model.Url;
import com.shortly.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UrlRepository extends JpaRepository<Url, Long> {
    Optional<Url> findByShortCode(String shortCode);
    List<Url> findByUser(User user);
    boolean existsByShortCode(String shortCode);
}
