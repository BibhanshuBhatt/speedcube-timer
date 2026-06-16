package com.speedcube.timer.controller;

import com.speedcube.timer.dto.SolveRequest;
import com.speedcube.timer.dto.SolveResponse;
import com.speedcube.timer.dto.StatsResponse;
import com.speedcube.timer.dto.PageResponse;
import com.speedcube.timer.service.SolveService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/solves")
public class SolveController {

    private final SolveService solveService;

    public SolveController(SolveService solveService) {
        this.solveService = solveService;
    }

    @PostMapping
    public ResponseEntity<SolveResponse> createSolve(@Valid @RequestBody SolveRequest request) {
        SolveResponse response = solveService.createSolve(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<PageResponse<SolveResponse>> getSolves(
            @RequestParam(required = false) String sessionId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        return ResponseEntity.ok(solveService.getSolves(sessionId, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<SolveResponse> getSolve(@PathVariable String id) {
        return ResponseEntity.ok(solveService.getSolve(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SolveResponse> updateSolve(
            @PathVariable String id,
            @RequestBody SolveRequest request) {
        return ResponseEntity.ok(solveService.updateSolve(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSolve(@PathVariable String id) {
        solveService.deleteSolve(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStats(@RequestParam String sessionId) {
        return ResponseEntity.ok(solveService.getStats(sessionId));
    }
}
