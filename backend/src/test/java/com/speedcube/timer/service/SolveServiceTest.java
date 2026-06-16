package com.speedcube.timer.service;

import com.speedcube.timer.dto.SolveRequest;
import com.speedcube.timer.dto.SolveResponse;
import com.speedcube.timer.dto.StatsResponse;
import com.speedcube.timer.model.Solve;
import com.speedcube.timer.model.enums.CubeType;
import com.speedcube.timer.model.enums.SolveStatus;
import com.speedcube.timer.repository.SolveRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SolveServiceTest {

    @Mock
    private SolveRepository solveRepository;

    @Mock
    private StatsService statsService;

    @InjectMocks
    private SolveService solveService;

    private Solve testSolve;

    @BeforeEach
    void setUp() {
        testSolve = new Solve();
        testSolve.setId("test-id-1");
        testSolve.setPlayerName("Cuber");
        testSolve.setCubeType(CubeType.THREE_BY_THREE);
        testSolve.setSolveTime(12345);
        testSolve.setEffectiveTime(12345);
        testSolve.setScramble("R U R' U'");
        testSolve.setDateTime(LocalDateTime.now());
        testSolve.setSessionId("session-1");
        testSolve.setStatus(SolveStatus.OK);
        testSolve.setNotes("");
        testSolve.setFavorite(false);
        testSolve.setSerialNumber(1);
    }

    @Test
    void createSolve_shouldSaveAndReturnResponse() {
        SolveRequest request = new SolveRequest();
        request.setPlayerName("Cuber");
        request.setCubeType("3x3");
        request.setSolveTime(12345);
        request.setScramble("R U R' U'");
        request.setSessionId("session-1");
        request.setStatus("OK");

        when(solveRepository.countBySessionId("session-1")).thenReturn(0L);
        when(solveRepository.save(any(Solve.class))).thenReturn(testSolve);

        SolveResponse response = solveService.createSolve(request);

        assertNotNull(response);
        assertEquals("test-id-1", response.getId());
        assertEquals("3x3", response.getCubeType());
        assertEquals(12345, response.getSolveTime());
        verify(solveRepository).save(any(Solve.class));
    }

    @Test
    void getSolve_shouldReturnSolve() {
        when(solveRepository.findById("test-id-1")).thenReturn(Optional.of(testSolve));

        SolveResponse response = solveService.getSolve("test-id-1");

        assertNotNull(response);
        assertEquals("test-id-1", response.getId());
    }

    @Test
    void getSolve_shouldThrowWhenNotFound() {
        when(solveRepository.findById("nonexistent")).thenReturn(Optional.empty());

        assertThrows(Exception.class, () -> solveService.getSolve("nonexistent"));
    }

    @Test
    void deleteSolve_shouldDeleteExistingSolve() {
        when(solveRepository.existsById("test-id-1")).thenReturn(true);

        solveService.deleteSolve("test-id-1");

        verify(solveRepository).deleteById("test-id-1");
    }

    @Test
    void getStats_shouldReturnStats() {
        List<Solve> solves = Arrays.asList(testSolve);
        StatsResponse expectedStats = new StatsResponse();
        expectedStats.setSolveCount(1);

        when(solveRepository.findBySessionIdOrderBySerialNumberAsc("session-1")).thenReturn(solves);
        when(statsService.calculateStats(solves)).thenReturn(expectedStats);

        StatsResponse stats = solveService.getStats("session-1");

        assertNotNull(stats);
        assertEquals(1, stats.getSolveCount());
    }
}
