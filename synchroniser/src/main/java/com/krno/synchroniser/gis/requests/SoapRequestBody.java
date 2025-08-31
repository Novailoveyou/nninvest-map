package com.krno.synchroniser.gis.requests;

import com.krno.synchroniser.gis.annotations.XmlField;
import com.krno.synchroniser.gis.annotations.XmlItem;

import java.lang.reflect.Field;

public class SoapRequestBody {

    @Override
    public String toString(){
        StringBuilder builder = new StringBuilder();
        Class<? extends SoapRequestBody> classItem = this.getClass();
        Field[] fields = classItem.getDeclaredFields();
        for(Field field : fields){
            XmlField annotation = field.getAnnotation(XmlField.class);
            String name = field.isAnnotationPresent(XmlField.class) ?
                    annotation.name() :
                    field.getName();
            String namespace = (field.isAnnotationPresent(XmlField.class) && !annotation.namespase().equals("")) ?
                    annotation.namespase() + ":":
                    "";
            String nullable = field.isAnnotationPresent(XmlField.class) ?
                    annotation.nullable() :
                    "none";
            try {
                Object value = field.get(this);
                if(nullable.equals("none") || value != null)
                    builder.append("<")
                            .append(namespace + name)
                            .append(">")
                            .append(value)
                            .append("</")
                            .append(namespace + name)
                            .append(">");
            } catch (IllegalAccessException e) {
                throw new RuntimeException(e);
            }
        }

        XmlItem annotation = this.getClass().getAnnotation(XmlItem.class);
        Class<? extends  SoapRequestBody> clsItem= this.getClass();
        String name = clsItem.isAnnotationPresent(XmlItem.class) ?
                annotation.name() :
                clsItem.getName();
        String namespace = clsItem.isAnnotationPresent(XmlItem.class) ?
                annotation.namespace() + ":":
                "";
        return fields.length != 0 ?
                String.format("<%s%s>%s</%s%s>",
                        namespace,
                        name,
                        builder.toString(),
                        namespace,
                        name):
                String.format("<%s%s/>",
                namespace,
                name);
    }
}
