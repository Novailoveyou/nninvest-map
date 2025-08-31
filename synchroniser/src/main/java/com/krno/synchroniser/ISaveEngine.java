package com.krno.synchroniser;

import java.util.HashMap;

public interface ISaveEngine<ReturnType, EntityType> {

    ReturnType save(EntityType entity);
    ReturnType update(String id, HashMap<String, Object> entity) throws IllegalAccessException;
    void delete(String id);
    ReturnType exists(String id, HashMap<String, Object> entity);
}
