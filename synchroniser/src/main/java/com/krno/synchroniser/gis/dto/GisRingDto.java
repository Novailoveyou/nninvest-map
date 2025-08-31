package com.krno.synchroniser.gis.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class GisRingDto {

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Ring{
        @JsonProperty("rings")
        public List<List<List<Double>>> rings;
    }

    @JsonProperty("rings")
    public Ring ring;
}
