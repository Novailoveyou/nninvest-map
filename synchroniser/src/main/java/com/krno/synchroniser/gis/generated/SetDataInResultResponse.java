
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for setDataInResultResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="setDataInResultResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="setDataResultResponse" type="{http://ehd.mos.com/}setDataInQueueResult" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "setDataInResultResponse", propOrder = {
    "setDataResultResponse"
})
public class SetDataInResultResponse {

    protected SetDataInQueueResult setDataResultResponse;

    /**
     * Gets the value of the setDataResultResponse property.
     * 
     * @return
     *     possible object is
     *     {@link SetDataInQueueResult }
     *     
     */
    public SetDataInQueueResult getSetDataResultResponse() {
        return setDataResultResponse;
    }

    /**
     * Sets the value of the setDataResultResponse property.
     * 
     * @param value
     *     allowed object is
     *     {@link SetDataInQueueResult }
     *     
     */
    public void setSetDataResultResponse(SetDataInQueueResult value) {
        this.setDataResultResponse = value;
    }

}
