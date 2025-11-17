package com.vibecoding.service;

import com.vibecoding.dto.BoardRequest;
import com.vibecoding.dto.BoardResponse;
import com.vibecoding.dto.PageResponse;
import com.vibecoding.entity.Board;
import com.vibecoding.entity.User;
import com.vibecoding.exception.ForbiddenException;
import com.vibecoding.exception.ResourceNotFoundException;
import com.vibecoding.repository.BoardRepository;
import com.vibecoding.repository.UserRepository;
import com.vibecoding.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class BoardService {

    private final BoardRepository boardRepository;
    private final UserRepository userRepository;

    // 게시글 목록 조회 (페이징)
    @Transactional(readOnly = true)
    public PageResponse<BoardResponse> getAllBoards(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Board> boards = boardRepository.findAllWithAuthor(pageable);

        Page<BoardResponse> boardResponses = boards.map(BoardResponse::fromEntityForList);

        log.info("Retrieved {} boards, page {} of {}", boardResponses.getContent().size(),
                page, boardResponses.getTotalPages());

        return PageResponse.of(boardResponses);
    }

    // 게시글 상세 조회
    @Transactional
    public BoardResponse getBoardById(Long id) {
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Board not found with id: " + id));

        // 조회수 증가
        board.incrementViewCount();
        boardRepository.save(board);

        log.info("Board retrieved: id={}, viewCount={}", board.getId(), board.getViewCount());

        return BoardResponse.fromEntity(board);
    }

    // 게시글 작성
    @Transactional
    public BoardResponse createBoard(BoardRequest request, UserPrincipal userPrincipal) {
        User author = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Board board = Board.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .author(author)
                .viewCount(0)
                .build();

        Board savedBoard = boardRepository.save(board);
        log.info("Board created: id={}, author={}", savedBoard.getId(), author.getEmail());

        return BoardResponse.fromEntity(savedBoard);
    }

    // 게시글 수정
    @Transactional
    public BoardResponse updateBoard(Long id, BoardRequest request, UserPrincipal userPrincipal) {
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Board not found with id: " + id));

        // 작성자 확인
        if (!board.isAuthor(userPrincipal.getId())) {
            throw new ForbiddenException("You don't have permission to update this board");
        }

        board.update(request.getTitle(), request.getContent());
        Board updatedBoard = boardRepository.save(board);

        log.info("Board updated: id={}", updatedBoard.getId());

        return BoardResponse.fromEntity(updatedBoard);
    }

    // 게시글 삭제
    @Transactional
    public void deleteBoard(Long id, UserPrincipal userPrincipal) {
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Board not found with id: " + id));

        // 작성자 확인
        if (!board.isAuthor(userPrincipal.getId())) {
            throw new ForbiddenException("You don't have permission to delete this board");
        }

        boardRepository.delete(board);
        log.info("Board deleted: id={}", id);
    }
}
