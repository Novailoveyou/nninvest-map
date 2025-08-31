package com.krno.synchroniser.storage.service;

import com.krno.synchroniser.storage.entity.HashEntity;
import com.krno.synchroniser.storage.repository.HashRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StorageService {

    @Autowired
    HashRepository hashRepository;

    public Integer getMapHash(String id){
        List<HashEntity> item = hashRepository.findAllByMapId(id);
        return (item != null && item.size() > 0) ? item.get(0).hash : null;
    }

    public Integer getGisHash(Integer id){
        List<HashEntity> items = hashRepository.findAllByGisId(id);
        if(items.size() > 0)
            return items.get(0).gisHash;
        return null;
    }

    public HashEntity getHashObject(Integer id){
        List<HashEntity> items = hashRepository.findAllByGisId(id);
        if(items.size() > 0)
            return items.get(0);
        return null;
    }


    public void save(String mapId, Integer hash, Integer gisId, Integer gisHash){
        hashRepository.save(new HashEntity(mapId, hash, gisId, gisHash));
    }
}
