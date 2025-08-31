package com.krno.synchroniser.storage.repository;

import com.krno.synchroniser.storage.entity.HashEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HashRepository extends JpaRepository<HashEntity, String> {

    List<HashEntity> findAllByGisId(Integer gisId);
    List<HashEntity> findAllByMapId(String mapId);
}
