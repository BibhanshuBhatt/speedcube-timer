package com.speedcube.timer.dto;

public class StatsResponse {
    private Long current;
    private Long best;
    private Long worst;
    private Long mean;
    private Long average;
    private Long ao5;
    private Long ao12;
    private Long ao50;
    private Long ao100;
    private Long sessionAverage;
    private int solveCount;

    public Long getCurrent() { return current; }
    public void setCurrent(Long current) { this.current = current; }
    public Long getBest() { return best; }
    public void setBest(Long best) { this.best = best; }
    public Long getWorst() { return worst; }
    public void setWorst(Long worst) { this.worst = worst; }
    public Long getMean() { return mean; }
    public void setMean(Long mean) { this.mean = mean; }
    public Long getAverage() { return average; }
    public void setAverage(Long average) { this.average = average; }
    public Long getAo5() { return ao5; }
    public void setAo5(Long ao5) { this.ao5 = ao5; }
    public Long getAo12() { return ao12; }
    public void setAo12(Long ao12) { this.ao12 = ao12; }
    public Long getAo50() { return ao50; }
    public void setAo50(Long ao50) { this.ao50 = ao50; }
    public Long getAo100() { return ao100; }
    public void setAo100(Long ao100) { this.ao100 = ao100; }
    public Long getSessionAverage() { return sessionAverage; }
    public void setSessionAverage(Long sessionAverage) { this.sessionAverage = sessionAverage; }
    public int getSolveCount() { return solveCount; }
    public void setSolveCount(int solveCount) { this.solveCount = solveCount; }
}
