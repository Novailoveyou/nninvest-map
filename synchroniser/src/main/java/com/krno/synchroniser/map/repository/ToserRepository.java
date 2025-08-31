package com.krno.synchroniser.map.repository;

import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.entity.MineralsEntity;
import com.krno.synchroniser.map.entity.ToserEntity;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ToserRepository extends ObjectRepository<ToserEntity> {

}