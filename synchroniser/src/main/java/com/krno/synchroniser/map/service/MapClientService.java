package com.krno.synchroniser.map.service;

import com.krno.synchroniser.ISaveEngine;
import com.krno.synchroniser.Logger;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.gis.annotations.GisIndex;
import com.krno.synchroniser.map.entity.ObjectEntity;
import com.krno.synchroniser.map.entity.ToserEntity;
import com.krno.synchroniser.map.repository.ObjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;

import java.lang.reflect.Field;
import java.lang.reflect.ParameterizedType;
import java.util.HashMap;
import java.util.List;
import java.util.UUID;

import com.krno.synchroniser.map.entity.Position;
import org.springframework.data.mongodb.repository.MongoRepository;


public abstract class MapClientService<MapEntity extends ObjectEntity> implements ISaveEngine<MapClientService.Item, MapEntity> {

    @Value("${gis.bound-x}")
    Double boundX = 0.004;

    @Value("${gis.bound-y}")
    Double boundY = 0.004;

    @Autowired
    Logger log;

    public class Item{
        public String id;
        public Integer hash;

        public Item(String id, Integer hash){
            this.id = id;
            this.hash = hash;
        }
    }

    @Override
    public Item update(String id, HashMap<String, Object> properties) throws IllegalAccessException {

        Class<MapEntity> type = (Class<MapEntity>)
                ((ParameterizedType) getClass().getGenericSuperclass())
                        .getActualTypeArguments()[0];

        MapEntity entity = getRepository().findById(id).orElse(null);
        if(entity == null)
            return null;

        BaseConverter<MapEntity> converter = getConverter();
        entity = converter.updateEntity(entity, properties);
        getRepository().save(entity);
        return new Item(id, null);
    }

    @Override
    public Item exists(String id, HashMap<String, Object> properties) {

        ObjectRepository<MapEntity> repository = getRepository();
        if(id != null){
            MapEntity item = repository.findById(id).orElse(null);
            if(item != null)
                return new Item(item._id, null);
        }

        Class<MapEntity> type = (Class<MapEntity>) ((ParameterizedType) getClass().getGenericSuperclass())
                        .getActualTypeArguments()[0];

        List<MapEntity> savedItems = repository.findByType(this.getType());
        for(Field field : type.getDeclaredFields()) {
            if (field.isAnnotationPresent(GisIndex.class)) {
                GisField annotation = field.getAnnotation(GisField.class);
                if (annotation != null) {
                    try {
                        Object proprtyValue = properties.get(annotation.name());
                        if (proprtyValue == null)
                            continue;

                        if (annotation.name().equals("geodata")) {
                            for (MapEntity savedItem : savedItems) {
                                Object savedValue = field.get(savedItem);
                                BaseConverter.GeoData geoData = getConverter().parseGeodata(proprtyValue.toString());

                                if (geoData != null &&
                                        savedValue != null &&
                                        isSame(geoData.coords, (List<List<Position>>) savedValue)) {
                                    log.debug("\t\t\t\tItem \"%s\" exist by geodata", savedItem.toString());
                                    return new Item(savedItem._id, savedItem.hashCode());
                                }
                            }
                        }
                    } catch (Exception e) {
                        log.error("\tGIS: Conversion exception: " + e.getMessage());
                        log.error("\tGIS: Value: " + properties.get(annotation.name()));
                    }
                }
            }
        }

        return null;
    }

    @Override
    public Item save(MapEntity entity) {
        if(entity._id == null)
            entity._id = UUID.randomUUID().toString();
        getRepository().save(entity);
        Integer hash = entity.hashCode();
        return new Item(entity._id, hash);
    }

    private Position getCenter(List<List<Position>> positions){
        Double lat = 0.0, lng = 0.0;
        Integer count = 0;
        for(List<Position> list : positions){
            for(Position pos : list){
                lat += pos.latitude;
                lng += pos.longitude;
                count++;
            }
        }
        if(count > 0)
            return new Position(lat/count, lng/count);
        return null;
    }

    private Boolean isSame(List<List<Position>> geoData1, List<List<Position>> geoData2){
        if(geoData1 == null || geoData2 == null)
            return false;

        if(isSingle(geoData1) && isSingle(geoData2)){
            Position outerPos = getCenter(geoData1);
            Position savedPos = getCenter(geoData2);

            Double scoreX = Math.abs(outerPos.latitude-savedPos.latitude);
            Double scoreY = Math.abs(outerPos.longitude-savedPos.longitude);
            if(outerPos != null &&
                    savedPos != null &&
                    scoreX <= boundX &&
                    scoreY <= boundY){
                return true;
            }
            return false;
        }
        if(isSingle(geoData1)){
            return contains(geoData1, geoData2);
        }
        if(isSingle(geoData2)){
            return contains(geoData2, geoData1);
        }
        return contains(geoData1, geoData2);
    }

    private Boolean contains(List<List<Position>> area1, List<List<Position>> area2){
        Boolean containsXPositive = false, containsXNegative = false;
        Boolean containsYPositive = false, containsYNegative = false;
        for(List<Position> list2 : area2){
            for(Position item : list2){
                for(List<Position> list1 : area1) {
                    for (Position point : list1) {
                        Double res = point.longitude - item.longitude;
                        containsXPositive = !containsXPositive ? res > 0 : containsXPositive;
                        containsXNegative = !containsXNegative ? res < 0 : containsXNegative;

                        res = point.latitude - item.latitude;
                        containsYPositive = !containsYPositive ? res > 0 : containsYPositive;
                        containsYNegative = !containsYNegative ? res < 0 : containsYNegative;

                        if (containsXPositive && containsYPositive &&
                                containsXNegative && containsYNegative)
                            return true;
                    }
                }
            }
        }
        return false;
    }

    private Boolean isSingle(List<List<Position>> geoData1){
        if(geoData1.size() == 1 && geoData1.get(0).size() == 1)
            return true;
        return false;
    }

    public abstract ObjectRepository<MapEntity> getRepository();

    public abstract String getType();

    public abstract BaseConverter<MapEntity> getConverter();
}
