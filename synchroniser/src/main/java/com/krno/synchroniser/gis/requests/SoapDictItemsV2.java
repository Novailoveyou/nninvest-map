package com.krno.synchroniser.gis.requests;

import com.krno.synchroniser.gis.annotations.XmlField;
import com.krno.synchroniser.gis.annotations.XmlItem;

@XmlItem(name = "getDictItemV2", namespace = "ehd")
public class SoapDictItemsV2 extends SoapRequestBody{

    @XmlField(name = "dictionaryId")
    public Long dictionaryId;

    @XmlField(name = "start")
    public Integer start;

    @XmlField(name = "end")
    public Integer end;

    public SoapDictItemsV2(Long dictionaryId, Integer start, Integer end){
        this.dictionaryId = dictionaryId;
        this.start = start;
        this.end = end;
    }
}
