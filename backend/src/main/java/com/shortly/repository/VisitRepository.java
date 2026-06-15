package com.shortly.repository;

import com.shortly.model.Url;
import com.shortly.model.Visit;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VisitRepository extends JpaRepository<Visit, Long> {
    List<Visit> findByUrlOrderByTimestampDesc(Url url);
    long countByUrl(Url url);
}
