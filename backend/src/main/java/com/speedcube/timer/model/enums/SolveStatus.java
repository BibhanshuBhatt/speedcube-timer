package com.speedcube.timer.model.enums;

public enum SolveStatus {
    OK("OK"),
    PLUS_TWO("+2"),
    DNF("DNF");

    private final String value;

    SolveStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    public static SolveStatus fromValue(String value) {
        for (SolveStatus status : values()) {
            if (status.value.equalsIgnoreCase(value)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unknown solve status: " + value);
    }
}
