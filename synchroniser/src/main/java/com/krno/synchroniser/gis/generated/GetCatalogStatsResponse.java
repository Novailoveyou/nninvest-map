
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogStatsResponse complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogStatsResponse"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element ref="{http://ehd.mos.com/}ehdCatalogStats" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogStatsResponse", propOrder = {
    "ehdCatalogStats"
})
public class GetCatalogStatsResponse {

    protected EhdCatalogStats ehdCatalogStats;

    /**
     * Gets the value of the ehdCatalogStats property.
     * 
     * @return
     *     possible object is
     *     {@link EhdCatalogStats }
     *     
     */
    public EhdCatalogStats getEhdCatalogStats() {
        return ehdCatalogStats;
    }

    /**
     * Sets the value of the ehdCatalogStats property.
     * 
     * @param value
     *     allowed object is
     *     {@link EhdCatalogStats }
     *     
     */
    public void setEhdCatalogStats(EhdCatalogStats value) {
        this.ehdCatalogStats = value;
    }

}
