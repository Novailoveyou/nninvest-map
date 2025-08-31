package com.krno.synchroniser.map.entity;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.List;

@Getter
@Setter
public class LanguageItem<Type> {

    @Field("RUSSIAN")
    public Type ru;

    @Field("ENGLISH")
    public Type en;

    @Field("CHINESE")
    public Type ch;

    public LanguageItem(Type ru, Type en, Type ch){
        this.ru = ru;
        this.en = en;
        this.ch = ch;
    }

    public LanguageItem(){
    }

    @Override
    public String toString(){
        return ru != null ? ru.toString() : "null";
    }
}
