
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogSpecResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogSpecResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdAttrSpec" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogSpecResponse", propOrder = {
    "ehdAttrSpec"
})
public class GetCatalogSpecResponse {

    protected EhdAttrSpec ehdAttrSpec;

    /**
     * Gets the value of the ehdAttrSpec property.
     * 
     * @return
     *     possible object is
     *     {@link EhdAttrSpec }
     *     
     */
    public EhdAttrSpec getEhdAttrSpec() {
        return ehdAttrSpec;
    }

    /**
     * Sets the value of the ehdAttrSpec property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdAttrSpec }
     *     
     */
    public void setEhdAttrSpec(EhdAttrSpec value) {
        this.ehdAttrSpec = value;
    }

}
