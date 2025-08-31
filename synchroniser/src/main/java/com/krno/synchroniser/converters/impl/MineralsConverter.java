package com.krno.synchroniser.converters.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.map.entity.Parameter;
import com.krno.synchroniser.map.entity.LanguageItem;
import com.krno.synchroniser.map.entity.MineralsEntity;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Component
public class MineralsConverter extends BaseConverter<MineralsEntity> {

    @Override
    protected MineralsEntity getInstance() {
        return new MineralsEntity();
    }

    @Override
    public MineralsEntity toMapEntity(HashMap<String, Object> properties) throws IllegalAccessException {
        MineralsEntity item = super.toMapEntity(properties);

        for(Field field : item.getClass().getDeclaredFields()){
            if(field.isAnnotationPresent(GisExclude.class)){
                GisField[] annotations = field.getAnnotationsByType(GisField.class);
                if(field.getName().equals("features")) {
                    List<Parameter> features = new ArrayList<>();
                    for (GisField annotation : annotations) {
                        Object value = properties.get(annotation.name());
                        String proprtyValue = value != null ? value.toString() : "";
                        Parameter feature = new Parameter();
                        feature.name = new LanguageItem<String>(annotation.title(), null, null);
                        feature.value = new LanguageItem<String>(proprtyValue, null, null);
                        features.add(feature);
                    }
                    try {
                        field.set(item, features);
                    } catch (IllegalAccessException ex) {
                        log.error("\tGIS: MINERALS conversion exception: %s", ex.getMessage());
                    }
                }
            }
        }
        return item;
    }
}