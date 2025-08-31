
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogItemsNewResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogItemsNewResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="ehdCatalogItemsset" type="{http://ehd.mos.com/}EhdCatalogItems" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogItemsNewResponse", propOrder = {
    "ehdCatalogItemsset"
})
public class GetCatalogItemsNewResponse {

    protected EhdCatalogItems ehdCatalogItemsset;

    /**
     * Gets the value of the ehdCatalogItemsset property.
     * 
     * @return
     *     possible object is
     *     {@link EhdCatalogItems }
     *     
     */
    public EhdCatalogItems getEhdCatalogItemsset() {
        return ehdCatalogItemsset;
    }

    /**
     * Sets the value of the ehdCatalogItemsset property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdCatalogItems }
     *     
     */
    public void setEhdCatalogItemsset(EhdCatalogItems value) {
        this.ehdCatalogItemsset = value;
    }

}
