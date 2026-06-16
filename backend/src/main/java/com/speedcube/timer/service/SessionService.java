package com.speedcube.timer.service;

import com.speedcube.timer.dto.SessionRequest;
import com.speedcube.timer.dto.SessionResponse;
import com.speedcube.timer.exception.ResourceNotFoundException;
import com.speedcube.timer.model.Session;
import com.speedcube.timer.model.enums.CubeType;
import com.speedcube.timer.repository.SessionRepository;
import com.speedcube.timer.repository.SolveRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;
    private final SolveRepository solveRepository;

    public SessionService(SessionRepository sessionRepository, SolveRepository solveRepository) {
        this.sessionRepository = sessionRepository;
        this.solveRepository = solveRepository;
    }

    public SessionResponse createSession(SessionRequest request) {
        Session session = new Session();
        session.setName(request.getName());
        session.setCubeType(CubeType.fromValue(request.getCubeType()));
        session.setPlayerName(request.getPlayerName());
        session.setCreatedAt(LocalDateTime.now());

        Session saved = sessionRepository.save(session);
        return SessionResponse.fromEntity(saved, 0);
    }

    public List<SessionResponse> getSessions() {
        return sessionRepository.findAll().stream()
                .map(session -> {
                    long count = solveRepository.countBySessionId(session.getId());
                    return SessionResponse.fromEntity(session, count);
                })
                .collect(Collectors.toList());
    }

    public SessionResponse updateSession(String id, SessionRequest request) {
        Session session = sessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Session", id));

        if (request.getName() != null) session.setName(request.getName());
        if (request.getCubeType() != null) session.setCubeType(CubeType.fromValue(request.getCubeType()));

        Session saved = sessionRepository.save(session);
        long count = solveRepository.countBySessionId(id);
        return SessionResponse.fromEntity(saved, count);
    }

    public void deleteSession(String id) {
        if (!sessionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Session", id);
        }
        solveRepository.deleteBySessionId(id);
        sessionRepository.deleteById(id);
    }
}
