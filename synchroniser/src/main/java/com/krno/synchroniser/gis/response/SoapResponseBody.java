package com.krno.synchroniser.gis.response;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "Body")
public class SoapResponseBody<Type> {

    @XmlElement(name = "")
    public Type content;
}
