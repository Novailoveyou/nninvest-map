package com.krno.synchroniser.converters.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.map.entity.Parameter;
import com.krno.synchroniser.map.entity.LanguageItem;
import com.krno.synchroniser.map.entity.ToserEntity;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Component
public class ToserConverter extends BaseConverter<ToserEntity> {

    @Override
    protected ToserEntity getInstance() {
        return new ToserEntity();
    }

    @Override
    public ToserEntity toMapEntity(HashMap<String, Object> properties) throws IllegalAccessException {
        ToserEntity item = super.toMapEntity(properties);

        try {
            setType(item, properties);
        }
        catch(NoSuchFieldException | IllegalAccessException ex){
            log.error("\tGIS: Can't set field type and category" + ex.getMessage());
        }

        for(Field field : item.getClass().getDeclaredFields()){
            if(field.isAnnotationPresent(GisExclude.class)){
                GisField[] annotations = field.getAnnotationsByType(GisField.class);
                if(field.getName().equals("features") ||
                   field.getName().equals("taxes")) {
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
                            log.error("\tGIS: Conversion exception: %s", ex.getMessage());
                        }
                }
            }
        }
        return item;
    }

    private void setType(ToserEntity item, HashMap<String, Object> properties)
            throws NoSuchFieldException, IllegalAccessException {

        Field field = item.getClass().getField("title");
        GisField annotation = field.getAnnotation(GisField.class);
        Object value = properties.get(annotation.name());
        String proprtyValue = value != null ? value.toString().toLowerCase() : "";

            //TODO
        String type = "TASED";
        String category = "2cb77e4d-f9e5-412b-ad47-68dd18efaca5";
        if(proprtyValue.contains("инкуб")) {
            type = "BUSINESS_INCUBATORS";
            category = "0fa25043-521d-4c83-9b7b-f80e14110dee";
        }
        else if(proprtyValue.contains("парк")){
            type = "CLUSTER_DEVELOPMENT";
            category = "288f3b1b-4116-4123-b74c-18548cc6611b";
        }
        else if(proprtyValue.contains("оэз")){
            type = "SEZ";
            category = "9bd4e483-6ca3-48df-8b88-cdaabdbb85f0";
        }
        field = item.getClass().getField("type");
        field.set(item, type);

        field = item.getClass().getField("category");
        field.set(item, category);
    }
}
