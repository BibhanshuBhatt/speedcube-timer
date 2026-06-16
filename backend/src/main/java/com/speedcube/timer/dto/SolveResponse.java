package com.speedcube.timer.dto;

import com.speedcube.timer.model.Solve;

import java.time.LocalDateTime;

public class SolveResponse {
    private String id;
    private String playerName;
    private String cubeType;
    private long solveTime;
    private long effectiveTime;
    private String scramble;
    private LocalDateTime dateTime;
    private int inspectionTime;
    private String sessionId;
    private String status;
    private String notes;
    private boolean favorite;
    private int serialNumber;

    public static SolveResponse fromEntity(Solve solve) {
        SolveResponse response = new SolveResponse();
        response.id = solve.getId();
        response.playerName = solve.getPlayerName();
        response.cubeType = solve.getCubeType().getValue();
        response.solveTime = solve.getSolveTime();
        response.effectiveTime = solve.getEffectiveTime();
        response.scramble = solve.getScramble();
        response.dateTime = solve.getDateTime();
        response.inspectionTime = solve.getInspectionTime();
        response.sessionId = solve.getSessionId();
        response.status = solve.getStatus().getValue();
        response.notes = solve.getNotes();
        response.favorite = solve.isFavorite();
        response.serialNumber = solve.getSerialNumber();
        return response;
    }

    public String getId() { return id; }
    public String getPlayerName() { return playerName; }
    public String getCubeType() { return cubeType; }
    public long getSolveTime() { return solveTime; }
    public long getEffectiveTime() { return effectiveTime; }
    public String getScramble() { return scramble; }
    public LocalDateTime getDateTime() { return dateTime; }
    public int getInspectionTime() { return inspectionTime; }
    public String getSessionId() { return sessionId; }
    public String getStatus() { return status; }
    public String getNotes() { return notes; }
    public boolean isFavorite() { return favorite; }
    public int getSerialNumber() { return serialNumber; }
}
