package com.krno.synchroniser.map.repository;

import com.krno.synchroniser.map.entity.MunicipalityEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MunicipalityRepository extends MongoRepository<MunicipalityEntity, String> {

}
