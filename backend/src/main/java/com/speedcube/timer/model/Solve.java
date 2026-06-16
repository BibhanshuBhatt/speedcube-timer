package com.speedcube.timer.model;

import com.speedcube.timer.model.enums.CubeType;
import com.speedcube.timer.model.enums.SolveStatus;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "solves")
public class Solve {
    @Id
    private String id;
    private String playerName;
    @Indexed
    private CubeType cubeType;
    private long solveTime;
    private long effectiveTime;
    private String scramble;
    private LocalDateTime dateTime;
    private int inspectionTime;
    @Indexed
    private String sessionId;
    private SolveStatus status;
    private String notes;
    private boolean favorite;
    private int serialNumber;

    public Solve() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }
    public CubeType getCubeType() { return cubeType; }
    public void setCubeType(CubeType cubeType) { this.cubeType = cubeType; }
    public long getSolveTime() { return solveTime; }
    public void setSolveTime(long solveTime) { this.solveTime = solveTime; }
    public long getEffectiveTime() { return effectiveTime; }
    public void setEffectiveTime(long effectiveTime) { this.effectiveTime = effectiveTime; }
    public String getScramble() { return scramble; }
    public void setScramble(String scramble) { this.scramble = scramble; }
    public LocalDateTime getDateTime() { return dateTime; }
    public void setDateTime(LocalDateTime dateTime) { this.dateTime = dateTime; }
    public int getInspectionTime() { return inspectionTime; }
    public void setInspectionTime(int inspectionTime) { this.inspectionTime = inspectionTime; }
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public SolveStatus getStatus() { return status; }
    public void setStatus(SolveStatus status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public boolean isFavorite() { return favorite; }
    public void setFavorite(boolean favorite) { this.favorite = favorite; }
    public int getSerialNumber() { return serialNumber; }
    public void setSerialNumber(int serialNumber) { this.serialNumber = serialNumber; }
}
