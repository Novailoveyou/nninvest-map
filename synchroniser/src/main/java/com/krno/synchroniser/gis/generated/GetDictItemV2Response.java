
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getDictItemV2Response complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getDictItemV2Response"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdDictionaryItemsV2" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getDictItemV2Response", propOrder = {
    "ehdDictionaryItemsV2"
})
public class GetDictItemV2Response {

    protected EhdDictionaryItemsV2 ehdDictionaryItemsV2;

    /**
     * Gets the value of the ehdDictionaryItemsV2 property.
     * 
     * @return
     *     possible object is
     *     {@link EhdDictionaryItemsV2 }
     *     
     */
    public EhdDictionaryItemsV2 getEhdDictionaryItemsV2() {
        return ehdDictionaryItemsV2;
    }

    /**
     * Sets the value of the ehdDictionaryItemsV2 property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdDictionaryItemsV2 }
     *     
     */
    public void setEhdDictionaryItemsV2(EhdDictionaryItemsV2 value) {
        this.ehdDictionaryItemsV2 = value;
    }

}
