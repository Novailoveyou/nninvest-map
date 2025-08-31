package com.krno.synchroniser.gis.requests;

import com.krno.synchroniser.gis.annotations.XmlField;
import com.krno.synchroniser.gis.annotations.XmlItem;

@XmlItem(name = "getDictItem", namespace = "ehd")
public class SoapDictItems extends SoapRequestBody{

    @XmlField(name = "dictionaryId")
    public Long dictionaryId;

    @XmlField(name = "start")
    public Integer start;

    @XmlField(name = "end")
    public Integer end;

    @XmlField(name = "elementId", nullable = "true")
    public String elementId;

    public SoapDictItems(Long dictionaryId, Integer start, Integer end, String elementId){
        this.dictionaryId = dictionaryId;
        this.start = start;
        this.end = end;
        this.elementId = elementId;
    }
}
