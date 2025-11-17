package com.vibecoding.dto;

import com.vibecoding.entity.Board;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BoardResponse {

    private Long id;
    private String title;
    private String content;
    private AuthorInfo author;
    private Integer viewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AuthorInfo {
        private Long id;
        private String username;
        private String email;
    }

    public static BoardResponse fromEntity(Board board) {
        return BoardResponse.builder()
                .id(board.getId())
                .title(board.getTitle())
                .content(board.getContent())
                .author(AuthorInfo.builder()
                        .id(board.getAuthor().getId())
                        .username(board.getAuthor().getUsername())
                        .email(board.getAuthor().getEmail())
                        .build())
                .viewCount(board.getViewCount())
                .createdAt(board.getCreatedAt())
                .updatedAt(board.getUpdatedAt())
                .build();
    }

    // 목록용 (내용 제외)
    public static BoardResponse fromEntityForList(Board board) {
        return BoardResponse.builder()
                .id(board.getId())
                .title(board.getTitle())
                .content(board.getContent().length() > 100
                        ? board.getContent().substring(0, 100) + "..."
                        : board.getContent())
                .author(AuthorInfo.builder()
                        .id(board.getAuthor().getId())
                        .username(board.getAuthor().getUsername())
                        .email(board.getAuthor().getEmail())
                        .build())
                .viewCount(board.getViewCount())
                .createdAt(board.getCreatedAt())
                .updatedAt(board.getUpdatedAt())
                .build();
    }
}
