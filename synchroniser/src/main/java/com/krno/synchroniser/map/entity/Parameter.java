package com.krno.synchroniser.map.entity;

import org.springframework.data.mongodb.core.mapping.Field;

public class Parameter {

    @Field("name")
    public LanguageItem<String> name;

    @Field("value")
    public LanguageItem<String> value;
}
