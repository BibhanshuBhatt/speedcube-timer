package com.speedcube.timer.model.enums;

public enum CubeType {
    TWO_BY_TWO("2x2"),
    THREE_BY_THREE("3x3"),
    FOUR_BY_FOUR("4x4"),
    FIVE_BY_FIVE("5x5"),
    PYRAMINX("pyraminx"),
    SKEWB("skewb"),
    MEGAMINX("megaminx");

    private final String value;

    CubeType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    public static CubeType fromValue(String value) {
        for (CubeType type : values()) {
            if (type.value.equalsIgnoreCase(value)) {
                return type;
            }
        }
        throw new IllegalArgumentException("Unknown cube type: " + value);
    }
}
