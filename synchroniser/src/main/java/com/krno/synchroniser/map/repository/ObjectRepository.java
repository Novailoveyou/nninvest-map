package com.krno.synchroniser.map.repository;

import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.entity.MineralsEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.repository.NoRepositoryBean;

import java.util.List;

@NoRepositoryBean
public interface ObjectRepository<MapEntity> extends MongoRepository<MapEntity, String> {

    List<MapEntity> findByType(String type);
}
