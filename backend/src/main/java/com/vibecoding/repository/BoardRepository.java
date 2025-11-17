package com.vibecoding.repository;

import com.vibecoding.entity.Board;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface BoardRepository extends JpaRepository<Board, Long> {

    // 페이징 처리된 게시글 목록 (작성자 정보 포함)
    @Query("SELECT b FROM Board b JOIN FETCH b.author")
    Page<Board> findAllWithAuthor(Pageable pageable);

    // 특정 사용자의 게시글 수
    long countByAuthorId(Long authorId);
}
