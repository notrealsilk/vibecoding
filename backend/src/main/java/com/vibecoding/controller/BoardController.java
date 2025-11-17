package com.vibecoding.controller;

import com.vibecoding.dto.ApiResponse;
import com.vibecoding.dto.BoardRequest;
import com.vibecoding.dto.BoardResponse;
import com.vibecoding.dto.PageResponse;
import com.vibecoding.security.UserPrincipal;
import com.vibecoding.service.BoardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/boards")
@RequiredArgsConstructor
@Slf4j
public class BoardController {

    private final BoardService boardService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<BoardResponse>>> getAllBoards(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        log.info("GET /boards - page: {}, size: {}", page, size);
        PageResponse<BoardResponse> response = boardService.getAllBoards(page, size);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BoardResponse>> getBoardById(@PathVariable Long id) {
        log.info("GET /boards/{}", id);
        BoardResponse response = boardService.getBoardById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BoardResponse>> createBoard(
            @Valid @RequestBody BoardRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("POST /boards - userId: {}", userPrincipal.getId());
        BoardResponse response = boardService.createBoard(request, userPrincipal);
        return ResponseEntity.ok(ApiResponse.success("Board created successfully", response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BoardResponse>> updateBoard(
            @PathVariable Long id,
            @Valid @RequestBody BoardRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("PUT /boards/{} - userId: {}", id, userPrincipal.getId());
        BoardResponse response = boardService.updateBoard(id, request, userPrincipal);
        return ResponseEntity.ok(ApiResponse.success("Board updated successfully", response));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteBoard(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("DELETE /boards/{} - userId: {}", id, userPrincipal.getId());
        boardService.deleteBoard(id, userPrincipal);
        return ResponseEntity.ok(ApiResponse.success("Board deleted successfully", null));
    }
}
