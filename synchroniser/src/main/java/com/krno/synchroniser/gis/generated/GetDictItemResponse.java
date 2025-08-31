
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getDictItemResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getDictItemResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdDictionaryItems" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getDictItemResponse", propOrder = {
    "ehdDictionaryItems"
})
public class GetDictItemResponse {

    protected EhdDictionaryItems ehdDictionaryItems;

    /**
     * Gets the value of the ehdDictionaryItems property.
     * 
     * @return
     *     possible object is
     *     {@link EhdDictionaryItems }
     *     
     */
    public EhdDictionaryItems getEhdDictionaryItems() {
        return ehdDictionaryItems;
    }

    /**
     * Sets the value of the ehdDictionaryItems property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdDictionaryItems }
     *     
     */
    public void setEhdDictionaryItems(EhdDictionaryItems value) {
        this.ehdDictionaryItems = value;
    }

}
