package com.krno.synchroniser.map.service.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.converters.impl.ToserConverter;
import com.krno.synchroniser.map.entity.ToserEntity;
import com.krno.synchroniser.map.repository.ObjectRepository;
import com.krno.synchroniser.map.repository.ToserRepository;
import com.krno.synchroniser.map.service.MapClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Component;

import java.util.HashMap;

@Component
public class MapToserClientService extends MapClientService<ToserEntity> {

    @Autowired
    ToserRepository repository;

    @Autowired
    ToserConverter converter;

    @Value("${gis.environment.type}")
    private String type;

    public Item update(String id, HashMap<String, Object> properties) throws IllegalAccessException {
        return super.update(id, properties);
    }

    @Override
    public void delete(String id) {

    }

    @Override
    public ObjectRepository<ToserEntity> getRepository() {
        return repository;
    }

    @Override
    public BaseConverter<ToserEntity> getConverter() {
        return converter;
    }

    @Override
    public String getType(){
        return this.type;
    }
}