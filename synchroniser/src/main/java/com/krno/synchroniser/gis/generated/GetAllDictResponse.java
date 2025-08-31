
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getAllDictResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getAllDictResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdDictionaries" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getAllDictResponse", propOrder = {
    "ehdDictionaries"
})
public class GetAllDictResponse {

    protected EhdDictionaries ehdDictionaries;

    /**
     * Gets the value of the ehdDictionaries property.
     * 
     * @return
     *     possible object is
     *     {@link EhdDictionaries }
     *     
     */
    public EhdDictionaries getEhdDictionaries() {
        return ehdDictionaries;
    }

    /**
     * Sets the value of the ehdDictionaries property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdDictionaries }
     *     
     */
    public void setEhdDictionaries(EhdDictionaries value) {
        this.ehdDictionaries = value;
    }

}
