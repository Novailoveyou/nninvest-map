package com.krno.synchroniser.map.entity;

import com.krno.synchroniser.gis.annotations.GisDefault;
import com.krno.synchroniser.gis.annotations.GisField;
import org.springframework.data.annotation.Id;
import java.util.List;
import org.springframework.data.mongodb.core.mapping.Field;

public abstract class ObjectEntity {

    @Id
    public String _id;

    @Field("status")
    public String status = "ACTIVE";

    @Field("municipalArea")
    @GisField(name = "municipality_string_MAPS")
    public String municipalArea;

    public abstract List<String> getCategory();

    @Override
    public int hashCode(){

        StringBuilder map = new StringBuilder();
        for(java.lang.reflect.Field field : this.getClass().getDeclaredFields()){
            map.append('\n').append(field.getName());
            try {
                Object value = field.get(this);
                if(value instanceof List){
                    for(Object element : (List)value)
                        map.append (element != null ? element.toString() : "null");
                }
                map.append(value == null ? "null" : value.toString());
            }
            catch (IllegalAccessException e) {
            }
        }
        return map.toString().hashCode();
    }
}
