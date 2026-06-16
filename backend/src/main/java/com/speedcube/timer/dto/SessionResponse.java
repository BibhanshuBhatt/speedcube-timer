package com.speedcube.timer.dto;

import com.speedcube.timer.model.Session;

import java.time.LocalDateTime;

public class SessionResponse {
    private String id;
    private String name;
    private String cubeType;
    private LocalDateTime createdAt;
    private String playerName;
    private long solveCount;

    public static SessionResponse fromEntity(Session session, long solveCount) {
        SessionResponse response = new SessionResponse();
        response.id = session.getId();
        response.name = session.getName();
        response.cubeType = session.getCubeType().getValue();
        response.createdAt = session.getCreatedAt();
        response.playerName = session.getPlayerName();
        response.solveCount = solveCount;
        return response;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getCubeType() { return cubeType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public String getPlayerName() { return playerName; }
    public long getSolveCount() { return solveCount; }
}
