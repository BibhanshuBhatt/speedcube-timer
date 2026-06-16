package com.speedcube.timer.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class SolveRequest {
    @NotBlank(message = "Player name is required")
    private String playerName;

    @NotBlank(message = "Cube type is required")
    private String cubeType;

    @Min(value = 0, message = "Solve time must be non-negative")
    private long solveTime;

    @NotBlank(message = "Scramble is required")
    private String scramble;

    private int inspectionTime;

    @NotBlank(message = "Session ID is required")
    private String sessionId;

    @NotNull(message = "Status is required")
    private String status;

    private String notes;
    private boolean favorite;

    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }
    public String getCubeType() { return cubeType; }
    public void setCubeType(String cubeType) { this.cubeType = cubeType; }
    public long getSolveTime() { return solveTime; }
    public void setSolveTime(long solveTime) { this.solveTime = solveTime; }
    public String getScramble() { return scramble; }
    public void setScramble(String scramble) { this.scramble = scramble; }
    public int getInspectionTime() { return inspectionTime; }
    public void setInspectionTime(int inspectionTime) { this.inspectionTime = inspectionTime; }
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public boolean isFavorite() { return favorite; }
    public void setFavorite(boolean favorite) { this.favorite = favorite; }
}
