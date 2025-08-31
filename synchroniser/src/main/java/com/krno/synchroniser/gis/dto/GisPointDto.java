package com.krno.synchroniser.gis.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.mongodb.core.mapping.Field;

@JsonIgnoreProperties(ignoreUnknown = true)
public class GisPointDto {

    @JsonProperty("x")
    public Double longitude;

    @JsonProperty("y")
    public Double latitude;

    public GisPointDto(Double latitude, Double longitude){
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public GisPointDto(){
    }

    public String toString(){
        return latitude.toString() + longitude.toString();
    }
}
