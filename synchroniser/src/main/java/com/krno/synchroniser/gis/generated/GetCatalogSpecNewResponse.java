
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogSpecNewResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogSpecNewResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdAttrSpecNew" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogSpecNewResponse", propOrder = {
    "ehdAttrSpecNew"
})
public class GetCatalogSpecNewResponse {

    protected EhdAttrSpecNew ehdAttrSpecNew;

    /**
     * Gets the value of the ehdAttrSpecNew property.
     * 
     * @return
     *     possible object is
     *     {@link EhdAttrSpecNew }
     *     
     */
    public EhdAttrSpecNew getEhdAttrSpecNew() {
        return ehdAttrSpecNew;
    }

    /**
     * Sets the value of the ehdAttrSpecNew property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdAttrSpecNew }
     *     
     */
    public void setEhdAttrSpecNew(EhdAttrSpecNew value) {
        this.ehdAttrSpecNew = value;
    }

}
