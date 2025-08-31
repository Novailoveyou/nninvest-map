package com.krno.synchroniser.map.service;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.ISyncEngine;
import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.repository.InvestRepository;
import com.krno.synchroniser.gis.service.GisSaveService;
import com.krno.synchroniser.storage.entity.HashEntity;
import com.krno.synchroniser.storage.repository.HashRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;

@Component
public class MapSyncService implements ISyncEngine {

    @Autowired
    InvestRepository investRepository;

    @Autowired
    GisSaveService gisSaveService;

    @Autowired
    HashRepository hashRepository;

    HashMap<String, Integer> hashes = new HashMap<>();

    @Autowired
    Logger log;

    public void init(){
        List<HashEntity> items = hashRepository.findAll();
        for(HashEntity item : items)
            hashes.put(item.mapId, item.hash);
    }

    @Override
    public void sync(){
        List<InvestEntity> items = investRepository.findAll();

        for(InvestEntity item : items){
            Integer hash = item.hashCode();
            Integer stored = hashes.get(item._id);

            if(stored == null){
                if(gisSaveService.save(item)) {
                    //TODO Normal saving of gis hash and id
                    hashRepository.save(new HashEntity(item._id, hash, null, null));
                    hashes.put(item._id, hash);
                }
                continue;
            }

            if(!hash.equals(stored)){
                if(gisSaveService.update(item)) {
                    //TODO Normal saving of gis hash and id
                    hashRepository.save(new HashEntity(item._id, hash, null, null));
                    hashes.put(item._id, hash);
                }
                log.debug(item._id);
            }
        }
    }
}
