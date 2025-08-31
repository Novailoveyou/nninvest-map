package com.krno.synchroniser.map.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "municipalareas")
public class MunicipalityEntity {

    @Id
    public String _id;

    @Field("title")
    public LanguageItem<String> title = null;

}
