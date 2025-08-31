package com.krno.synchroniser.gis.service;

import com.krno.synchroniser.map.entity.ObjectEntity;
import org.springframework.stereotype.Component;

@Component
public class GisSaveService {

    public boolean save(ObjectEntity entity){
        return true;
    }
    public boolean update(ObjectEntity entity){
        return true;
    }
    public boolean delete(ObjectEntity entity){
        return true;
    }
}
