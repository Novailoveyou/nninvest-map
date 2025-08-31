package com.krno.synchroniser.map.service.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.converters.impl.InvestmentConverter;
import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.repository.InvestRepository;
import com.krno.synchroniser.map.repository.ObjectRepository;
import com.krno.synchroniser.map.service.MapClientService;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class MapInvestmentClientService extends MapClientService<InvestEntity> {

    @Autowired
    InvestRepository repository;

    @Autowired
    InvestmentConverter converter;

    @Getter
    @Value("${gis.investments.type}")
    private String type;

    @Override
    public Item save(InvestEntity entity) {
        entity._id = UUID.randomUUID().toString();
        repository.save(entity);
        Integer hash = entity.hashCode();
        return new Item(entity._id, hash);
    }

    @Override
    public void delete(String id) {
    }

    @Override
    public ObjectRepository<InvestEntity> getRepository() {
        return this.repository;
    }

    @Override
    public BaseConverter<InvestEntity> getConverter() {
        return converter;
    }

    @Override
    public String getType(){
        return this.type;
    }
}
