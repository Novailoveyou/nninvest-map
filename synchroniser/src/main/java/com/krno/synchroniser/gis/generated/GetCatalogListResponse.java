
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogListResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogListResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdCatalogs" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogListResponse", propOrder = {
    "ehdCatalogs"
})
public class GetCatalogListResponse {

    protected EhdCatalogs ehdCatalogs;

    /**
     * Gets the value of the ehdCatalogs property.
     * 
     * @return
     *     possible object is
     *     {@link EhdCatalogs }
     *     
     */
    public EhdCatalogs getEhdCatalogs() {
        return ehdCatalogs;
    }

    /**
     * Sets the value of the ehdCatalogs property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdCatalogs }
     *     
     */
    public void setEhdCatalogs(EhdCatalogs value) {
        this.ehdCatalogs = value;
    }

}
