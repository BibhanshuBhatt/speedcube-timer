package com.speedcube.timer.service;

import com.speedcube.timer.dto.SolveRequest;
import com.speedcube.timer.dto.SolveResponse;
import com.speedcube.timer.dto.StatsResponse;
import com.speedcube.timer.dto.PageResponse;
import com.speedcube.timer.exception.ResourceNotFoundException;
import com.speedcube.timer.model.Solve;
import com.speedcube.timer.model.enums.CubeType;
import com.speedcube.timer.model.enums.SolveStatus;
import com.speedcube.timer.repository.SolveRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SolveService {

    private final SolveRepository solveRepository;
    private final StatsService statsService;

    public SolveService(SolveRepository solveRepository, StatsService statsService) {
        this.solveRepository = solveRepository;
        this.statsService = statsService;
    }

    public SolveResponse createSolve(SolveRequest request) {
        Solve solve = new Solve();
        solve.setPlayerName(request.getPlayerName());
        solve.setCubeType(CubeType.fromValue(request.getCubeType()));
        solve.setSolveTime(request.getSolveTime());
        solve.setScramble(request.getScramble());
        solve.setDateTime(LocalDateTime.now());
        solve.setInspectionTime(request.getInspectionTime());
        solve.setSessionId(request.getSessionId());
        solve.setStatus(SolveStatus.fromValue(request.getStatus()));
        solve.setNotes(request.getNotes() != null ? request.getNotes() : "");
        solve.setFavorite(request.isFavorite());

        long count = solveRepository.countBySessionId(request.getSessionId());
        solve.setSerialNumber((int) count + 1);

        SolveStatus status = solve.getStatus();
        if (status == SolveStatus.DNF) {
            solve.setEffectiveTime(Long.MAX_VALUE);
        } else if (status == SolveStatus.PLUS_TWO) {
            solve.setEffectiveTime(solve.getSolveTime() + 2000);
        } else {
            solve.setEffectiveTime(solve.getSolveTime());
        }

        Solve saved = solveRepository.save(solve);
        return SolveResponse.fromEntity(saved);
    }

    public PageResponse<SolveResponse> getSolves(String sessionId, int page, int size) {
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "serialNumber"));
        Page<Solve> solvePage;
        if (sessionId != null && !sessionId.isEmpty()) {
            solvePage = solveRepository.findBySessionIdOrderBySerialNumberDesc(sessionId, pageRequest);
        } else {
            solvePage = solveRepository.findAll(pageRequest);
        }
        return PageResponse.from(solvePage, SolveResponse::fromEntity);
    }

    public SolveResponse getSolve(String id) {
        Solve solve = solveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solve", id));
        return SolveResponse.fromEntity(solve);
    }

    public SolveResponse updateSolve(String id, SolveRequest request) {
        Solve solve = solveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solve", id));

        if (request.getStatus() != null) {
            SolveStatus status = SolveStatus.fromValue(request.getStatus());
            solve.setStatus(status);
            if (status == SolveStatus.DNF) {
                solve.setEffectiveTime(Long.MAX_VALUE);
            } else if (status == SolveStatus.PLUS_TWO) {
                solve.setEffectiveTime(solve.getSolveTime() + 2000);
            } else {
                solve.setEffectiveTime(solve.getSolveTime());
            }
        }
        if (request.getNotes() != null) solve.setNotes(request.getNotes());
        solve.setFavorite(request.isFavorite());

        Solve saved = solveRepository.save(solve);
        return SolveResponse.fromEntity(saved);
    }

    public void deleteSolve(String id) {
        if (!solveRepository.existsById(id)) {
            throw new ResourceNotFoundException("Solve", id);
        }
        solveRepository.deleteById(id);
    }

    public StatsResponse getStats(String sessionId) {
        List<Solve> solves = solveRepository.findBySessionIdOrderBySerialNumberAsc(sessionId);
        return statsService.calculateStats(solves);
    }
}
