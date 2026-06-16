package com.speedcube.timer.service;

import com.speedcube.timer.dto.StatsResponse;
import com.speedcube.timer.model.Solve;
import com.speedcube.timer.model.enums.SolveStatus;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StatsService {

    private static final long DNF_VALUE = Long.MAX_VALUE;

    public StatsResponse calculateStats(List<Solve> solves) {
        StatsResponse stats = new StatsResponse();
        stats.setSolveCount(solves.size());

        if (solves.isEmpty()) return stats;

        Solve lastSolve = solves.get(solves.size() - 1);
        stats.setCurrent(getEffectiveTime(lastSolve));
        stats.setBest(calculateBest(solves));
        stats.setWorst(calculateWorst(solves));
        stats.setMean(calculateMean(solves));

        if (solves.size() >= 3) stats.setAverage(calculateAoN(solves, solves.size()));
        if (solves.size() >= 5) stats.setAo5(calculateAoN(solves, 5));
        if (solves.size() >= 12) stats.setAo12(calculateAoN(solves, 12));
        if (solves.size() >= 50) stats.setAo50(calculateAoN(solves, 50));
        if (solves.size() >= 100) stats.setAo100(calculateAoN(solves, 100));
        if (solves.size() >= 3) stats.setSessionAverage(calculateAoN(solves, solves.size()));

        return stats;
    }

    private long getEffectiveTime(Solve solve) {
        if (solve.getStatus() == SolveStatus.DNF) return DNF_VALUE;
        if (solve.getStatus() == SolveStatus.PLUS_TWO) return solve.getSolveTime() + 2000;
        return solve.getSolveTime();
    }

    private Long calculateAoN(List<Solve> solves, int n) {
        if (solves.size() < n) return null;
        List<Solve> recent = solves.subList(solves.size() - n, solves.size());
        List<Long> times = recent.stream().map(this::getEffectiveTime).collect(Collectors.toList());
        long dnfCount = times.stream().filter(t -> t == DNF_VALUE).count();
        if (dnfCount > 1) return DNF_VALUE;

        List<Long> sorted = new ArrayList<>(times);
        Collections.sort(sorted);
        List<Long> trimmed = sorted.subList(1, sorted.size() - 1);
        long sum = trimmed.stream().mapToLong(Long::longValue).sum();
        return Math.round((double) sum / trimmed.size());
    }

    private Long calculateMean(List<Solve> solves) {
        List<Long> valid = solves.stream()
                .map(this::getEffectiveTime)
                .filter(t -> t != DNF_VALUE)
                .collect(Collectors.toList());
        if (valid.isEmpty()) return null;
        long sum = valid.stream().mapToLong(Long::longValue).sum();
        return Math.round((double) sum / valid.size());
    }

    private Long calculateBest(List<Solve> solves) {
        return solves.stream()
                .map(this::getEffectiveTime)
                .filter(t -> t != DNF_VALUE)
                .min(Long::compareTo)
                .orElse(null);
    }

    private Long calculateWorst(List<Solve> solves) {
        boolean hasDnf = solves.stream().anyMatch(s -> s.getStatus() == SolveStatus.DNF);
        if (hasDnf) return DNF_VALUE;
        return solves.stream()
                .map(this::getEffectiveTime)
                .max(Long::compareTo)
                .orElse(null);
    }
}
