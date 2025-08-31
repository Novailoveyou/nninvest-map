package com.krno.synchroniser.gis.requests;

import com.krno.synchroniser.gis.annotations.XmlField;
import com.krno.synchroniser.gis.annotations.XmlItem;

@XmlItem(name = "getCatalogItems", namespace = "ehd")
public class SoapItemsRequest extends SoapRequestBody{

    @XmlField(name = "idCatalog")
    public Integer idCatalog;

    @XmlField(name = "start")
    public Integer start;

    @XmlField(name = "end")
    public Integer end;

    @XmlField(name = "getFullSpec")
    public Integer getFullSpec;

    @XmlField(name = "idGlobalObject")
    public Integer idGlobalObject;

    @XmlField(name = "fetchGeodata")
    public Boolean fetchGeodata = true;

    public SoapItemsRequest(Integer catalogId, Integer start, Integer end){
        this.idCatalog = catalogId;
        this.start = start;
        this.end = end;
    }
}
