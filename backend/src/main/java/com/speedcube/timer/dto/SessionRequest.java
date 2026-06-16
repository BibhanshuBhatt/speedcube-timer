package com.speedcube.timer.dto;

import jakarta.validation.constraints.NotBlank;

public class SessionRequest {
    @NotBlank(message = "Session name is required")
    private String name;

    @NotBlank(message = "Cube type is required")
    private String cubeType;

    @NotBlank(message = "Player name is required")
    private String playerName;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCubeType() { return cubeType; }
    public void setCubeType(String cubeType) { this.cubeType = cubeType; }
    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }
}
