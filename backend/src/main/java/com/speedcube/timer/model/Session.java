package com.speedcube.timer.model;

import com.speedcube.timer.model.enums.CubeType;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "sessions")
public class Session {
    @Id
    private String id;
    private String name;
    private CubeType cubeType;
    private LocalDateTime createdAt;
    private String playerName;

    public Session() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public CubeType getCubeType() { return cubeType; }
    public void setCubeType(CubeType cubeType) { this.cubeType = cubeType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }
}
