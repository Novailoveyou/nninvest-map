
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for generateXmlByCatalogIdResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="generateXmlByCatalogIdResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="setDataResponse" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "generateXmlByCatalogIdResponse", propOrder = {
    "setDataResponse"
})
public class GenerateXmlByCatalogIdResponse {

    protected String setDataResponse;

    /**
     * Gets the value of the setDataResponse property.
     * 
     * @return
     *     possible object is
     *     {@link String }
     *     
     */
    public String getSetDataResponse() {
        return setDataResponse;
    }

    /**
     * Sets the value of the setDataResponse property.
     * 
     * @param value
     *     allowed object is
     *     {@link String }
     *     
     */
    public void setSetDataResponse(String value) {
        this.setDataResponse = value;
    }

}
