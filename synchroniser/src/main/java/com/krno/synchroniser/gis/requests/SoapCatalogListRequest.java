package com.krno.synchroniser.gis.requests;

import com.krno.synchroniser.gis.annotations.XmlField;
import com.krno.synchroniser.gis.annotations.XmlItem;


@XmlItem(name = "getCatalogList", namespace = "ehd")
public class SoapCatalogListRequest extends SoapRequestBody{

    @XmlField(name = "isAccumulated")
    public Boolean isAccumulated;

    public SoapCatalogListRequest(Boolean isAccumulated){
        this.isAccumulated = isAccumulated;
    }
}
