package com.krno.synchroniser.map.entity;

import org.springframework.data.mongodb.core.mapping.Field;

public class Comment {

    @Field("photo")
    public String photo;

    @Field("comment")
    public String comment;

    @Override
    public String toString(){
        return photo + comment;
    }
}
