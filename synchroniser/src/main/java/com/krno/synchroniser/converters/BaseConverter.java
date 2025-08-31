package com.krno.synchroniser.converters;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.krno.synchroniser.Dictionaries;
import com.krno.synchroniser.Logger;
import com.krno.synchroniser.Utils;
import com.krno.synchroniser.gis.annotations.GisDefault;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.gis.annotations.GisFields;
import com.krno.synchroniser.gis.dto.GisPointDto;
import com.krno.synchroniser.gis.dto.GisRingDto;
import com.krno.synchroniser.map.entity.LanguageItem;
import com.krno.synchroniser.map.entity.ObjectEntity;
import com.krno.synchroniser.map.entity.Position;
import org.apache.logging.log4j.util.Strings;
import org.springframework.beans.factory.annotation.Autowired;

import java.lang.reflect.Field;
import java.lang.reflect.ParameterizedType;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public abstract class BaseConverter<MapEntity extends ObjectEntity> {

    protected ObjectMapper mapper = new ObjectMapper();

    @Autowired
    protected Logger log;

    @Autowired
    protected Dictionaries dictionaries;

    public static class GeoData{
        public List<List<Position>> coords = new ArrayList<>();
        public String specificator;

        public GeoData(List<List<Position>> coords, String specificator){
            this.coords = coords;
            this.specificator = specificator;
        }
    }

    public MapEntity toMapEntity(HashMap<String, Object> properties) throws IllegalAccessException {
        MapEntity item = getInstance();
        updateEntity(item, properties);
        return item;
    }

    public MapEntity updateEntity(MapEntity item, HashMap<String, Object> properties) throws IllegalAccessException {

        Object property = properties.get("municipality_string_MAPS");
        if(property != null) {
            item.municipalArea = convertMunicipality(property.toString(),
                    dictionaries.map.get("minicipality_dictionary"));
        }

        for(Field field : item.getClass().getDeclaredFields()){
            GisField[] annotations = field.getAnnotationsByType(GisField.class);
            if(annotations != null){
                Boolean hasValue = false;

                Object proprtyValue = null;
                for(GisField annotation : annotations) {
                    try {
                        /*String[] names = annotation.name().split("&");
                        Object proprtyValue = null;
                        for(String name : names) {
                            Object value = convertDictionary(properties.get(name), annotation.dictionary());

                            if(proprtyValue == null)
                                proprtyValue = value;
                            else {
                                if (value instanceof String)
                                    proprtyValue += value;
                            }
                        }*/

                        proprtyValue = convertDictionary(properties.get(annotation.name()), annotation.dictionary());
                            if (proprtyValue == null)
                                continue;

                            hasValue = true;
                            if (annotation.name().equals("geodata")) {
                                try {
                                    GeoData geoData = parseGeodata(proprtyValue.toString());
                                    if (geoData != null) {
                                        field.set(item, geoData.coords);
                                        Field geoTypeField = item.getClass().getField("visualType");
                                        geoTypeField.set(item, geoData.specificator);
                                    }
                                } catch (IllegalAccessException ex) {
                                    log.error("\tGIS: Geodata conversion exception: %s", ex.getMessage());
                                } catch (Exception e) {
                                    throw new RuntimeException(e);
                                }
                                continue;
                            }

                            if (field.getType().equals(List.class)) continue;

                            if (field.getType().equals(LanguageItem.class)) {
                                LanguageItem<String> value = (LanguageItem<String>) field.get(item);
                                if (value == null)
                                    value = new LanguageItem<String>();

                                if (proprtyValue instanceof String)
                                    value.ru = (String) proprtyValue;

                                if (proprtyValue instanceof Boolean) {
                                    value.ru = (Boolean) proprtyValue ? "Присутствует" : "Отсутствует";
                                    value.en = (Boolean) proprtyValue ? "Availible" : "Not availible";
                                }

                                field.set(item, value);
                                continue;
                            }
                            else {
                                try {
                                    proprtyValue = tryParseValue(field, proprtyValue);
                                } catch (Exception ex) {
                                    continue;
                                }
                            }

                        field.set(item, proprtyValue);
                    }
                    catch (Exception ex) {
                        log.error(ex.getMessage());
                        throw ex;
                    }
                }

                if (!hasValue && item._id == null) {
                    GisDefault defaultAnnotation = field.getAnnotation(GisDefault.class);
                    if(defaultAnnotation != null)
                        try {
                            field.set(item, defaultAnnotation.value());
                        }
                        catch (Exception ex){
                            log.error("\t\tDefault value is unconvertable for field " + field.getName());
                            continue;
                        }
                }
            }
        }

        return item;
    }

    private String convertMunicipality(String pattern, HashMap<String, Object> dictionary){
        String value = null;
        Integer max = 0;
        for(Map.Entry<String, Object> item : dictionary.entrySet()){
            Integer result = Utils.interceptor(item.getKey(), pattern);
            if(result > max){
                max= result;
                value = item.getValue().toString();
            }
        }
        return value;
    }

    abstract protected MapEntity getInstance();

    public HashMap<String, Object> toGisEntity(MapEntity investArea) {
        //TODO
        return null;
    }

    //-------------------------------------------------
    public Object convertDictionary(Object value, String dictId){
        if (dictId != null && !dictId.equals("")) {
            HashMap<String, Object> dictionary = dictionaries.map.get(dictId);
            if (dictionary != null && value != null)
                value = dictionary.get(value.toString());
        }
        return value;
    }

    public GeoData parseGeodata(String data) throws Exception {

        if(data.equals(""))
            return null;

        String pointPattern = "\\{[\\s\\n\\t\\\"xy]*:[\\s\\n\\t\\d\\.]*,[\\s\\n\\t\\\"xy]*:[\\s\\n\\t\\d\\.]*,[^|]*}";
        String linePattern = "\\{[\\s\\n\\t]*\\\"paths\\\":[\\s\\n\\t\\w\\.]*}";
        String ringPattern = "\\{[\\s\\n\\t]*\\\"rings\\\":[^|]*}";
        try {
            String[] parts = data.split("\\|\\|\\|");


            /*Pattern pattern = Pattern.compile(ringPattern);
            Matcher matcher = pattern.matcher(data);
            String strData = matcher.group(0);*/
            String strData = parts[2];
            if(strData != null){
                GisRingDto position = mapper.readValue(strData, GisRingDto.class);
                if(position != null &&
                        position.ring != null &&
                        position.ring.rings != null &&
                        position.ring.rings.size() > 0
                ){
                    List<List<Position>> listPositions = new ArrayList<>();
                    for(List<List<Double>> r1 : position.ring.rings){
                        List<Position> positions = new ArrayList<>();
                        for(List<Double> r2 : r1){
                            if(r2.size() != 2)
                                throw new Exception("Geo ring conversion error");

                            Position point = new Position(r2.get(1), r2.get(0));
                            positions.add(point);
                        }
                        listPositions.add(positions);
                    }
                    return new GeoData(listPositions, "POLYGON");
                }
            }

            /*pattern = Pattern.compile(pointPattern);
            matcher = pattern.matcher(data);
            strData = matcher.group(0);*/

            strData = parts[0];
            if(strData != null){
                GisPointDto point = mapper.readValue(strData, GisPointDto.class);
                return new GeoData(List.of(List.of(new Position(point.latitude, point.longitude))), "POINT");
            }
        }
        catch (Exception ex){
            log.error("\tGIS: Geodata json parsing exception: " + ex.getMessage());
        }
        return null;
    }

    //-------------------------------------------------
    public Integer getHash(HashMap<String, Object> properties){

        Class<MapEntity> type = (Class<MapEntity>)
                ((ParameterizedType) getClass().getGenericSuperclass())
                        .getActualTypeArguments()[0];

        StringBuilder builder = new StringBuilder();
        for(Field field : type.getDeclaredFields()) {
            GisField[] annotations = field.getAnnotationsByType(GisField.class);
            if(annotations != null)
                for(GisField annotation : annotations) {
                    Object proprtyValue = properties.get(annotation.name());
                    if (proprtyValue != null) {
                        builder.append(field.getName()).append(proprtyValue.toString());
                    }
                }
        }
        return builder.toString().hashCode();
    }
    private Object tryParseValue(Field field, Object proprtyValue) {
        try {
            if (proprtyValue != null && !field.getType().equals(proprtyValue.getClass())) {
                if (field.getType().equals(String.class))
                    return proprtyValue.toString();
                else if (field.getType().equals(Integer.class)) {
                    if(proprtyValue instanceof Number){
                        return ((Number)proprtyValue).intValue();
                    }
                    return Integer.parseInt(proprtyValue.toString());
                }
                else if (field.getType().equals(Double.class)) {
                    if(proprtyValue instanceof Number){
                        return ((Number)proprtyValue).doubleValue();
                    }
                    return Double.parseDouble(proprtyValue.toString().replace(",", "."));
                }
            }
        }
        catch(Exception ex){
            log.error("\tGIS: CONVERSION %s FIELD EXCEPTION: %s", field.getName(), ex.getMessage());
            throw ex;
        }
        return proprtyValue;
    }
}
