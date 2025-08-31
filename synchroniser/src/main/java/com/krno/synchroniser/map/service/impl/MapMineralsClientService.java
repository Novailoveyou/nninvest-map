package com.krno.synchroniser.map.service.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.converters.impl.MineralsConverter;
import com.krno.synchroniser.map.entity.MineralsEntity;
import com.krno.synchroniser.map.repository.MineralsRepository;
import com.krno.synchroniser.map.repository.ObjectRepository;
import com.krno.synchroniser.map.service.MapClientService;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Component;

import java.util.HashMap;

@Component
public class MapMineralsClientService extends MapClientService<MineralsEntity> {

    @Autowired
    MineralsRepository repository;

    @Autowired
    MineralsConverter converter;

    @Getter
    @Value("${gis.minerals.type}")
    private String type;

    @Override
    public void delete(String id){
        //TODO
    }

    @Override
    public ObjectRepository<MineralsEntity> getRepository() {
        return repository;
    }

    @Override
    public BaseConverter<MineralsEntity> getConverter() {
        return converter;
    }

    @Override
    public String getType(){
        return this.type;
    }
}