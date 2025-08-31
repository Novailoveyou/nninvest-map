
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for setDataInQueueResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="setDataInQueueResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="setDataQueueResponse" type="{http://ehd.mos.com/}setDataInResult2" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "setDataInQueueResponse", propOrder = {
    "setDataQueueResponse"
})
public class SetDataInQueueResponse {

    protected SetDataInResult2 setDataQueueResponse;

    /**
     * Gets the value of the setDataQueueResponse property.
     * 
     * @return
     *     possible object is
     *     {@link SetDataInResult2 }
     *     
     */
    public SetDataInResult2 getSetDataQueueResponse() {
        return setDataQueueResponse;
    }

    /**
     * Sets the value of the setDataQueueResponse property.
     * 
     * @param value
     *     allowed object is
     *     {@link SetDataInResult2 }
     *     
     */
    public void setSetDataQueueResponse(SetDataInResult2 value) {
        this.setDataQueueResponse = value;
    }

}
