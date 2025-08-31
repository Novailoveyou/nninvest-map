package com.krno.synchroniser.map.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.mongodb.core.mapping.Field;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Position {

    @Field("latitude")
    @JsonProperty("y")
    public Double latitude;

    @Field("longitude")
    @JsonProperty("x")
    public Double longitude;

    public Position(Double latitude, Double longitude){
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public Position(){

    }

    public String toString(){
        return latitude.toString() + longitude.toString();
    }
}
