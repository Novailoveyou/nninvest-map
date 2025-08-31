package com.krno.synchroniser.gis.response;

import javax.xml.bind.JAXBElement;
import javax.xml.bind.annotation.*;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "Envelope")
public class SoapResponse<Type> {

    @XmlElementRef(name = "Body", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    public SoapResponseBody<Type> body;
}
