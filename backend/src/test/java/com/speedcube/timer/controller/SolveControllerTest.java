package com.speedcube.timer.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.speedcube.timer.dto.SolveRequest;
import com.speedcube.timer.dto.SolveResponse;
import com.speedcube.timer.dto.StatsResponse;
import com.speedcube.timer.service.SolveService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.bean.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(SolveController.class)
class SolveControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private SolveService solveService;

    @Test
    void createSolve_shouldReturn201() throws Exception {
        SolveRequest request = new SolveRequest();
        request.setPlayerName("Cuber");
        request.setCubeType("3x3");
        request.setSolveTime(12345);
        request.setScramble("R U R' U'");
        request.setSessionId("session-1");
        request.setStatus("OK");

        SolveResponse response = new SolveResponse();

        when(solveService.createSolve(any(SolveRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/solves")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
    }

    @Test
    void getSolve_shouldReturn200() throws Exception {
        SolveResponse response = new SolveResponse();
        when(solveService.getSolve("test-id")).thenReturn(response);

        mockMvc.perform(get("/api/solves/test-id"))
                .andExpect(status().isOk());
    }

    @Test
    void getStats_shouldReturn200() throws Exception {
        StatsResponse stats = new StatsResponse();
        stats.setSolveCount(5);
        when(solveService.getStats("session-1")).thenReturn(stats);

        mockMvc.perform(get("/api/solves/stats").param("sessionId", "session-1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.solveCount").value(5));
    }

    @Test
    void deleteSolve_shouldReturn204() throws Exception {
        mockMvc.perform(delete("/api/solves/test-id"))
                .andExpect(status().isNoContent());
    }
}
