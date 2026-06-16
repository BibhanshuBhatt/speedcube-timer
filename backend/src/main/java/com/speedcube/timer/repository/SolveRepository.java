package com.speedcube.timer.repository;

import com.speedcube.timer.model.Solve;
import com.speedcube.timer.model.enums.CubeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SolveRepository extends MongoRepository<Solve, String> {
    Page<Solve> findBySessionIdOrderBySerialNumberDesc(String sessionId, Pageable pageable);
    List<Solve> findBySessionIdOrderBySerialNumberAsc(String sessionId);
    List<Solve> findBySessionIdAndCubeTypeOrderBySerialNumberAsc(String sessionId, CubeType cubeType);
    long countBySessionId(String sessionId);
    void deleteBySessionId(String sessionId);
}
