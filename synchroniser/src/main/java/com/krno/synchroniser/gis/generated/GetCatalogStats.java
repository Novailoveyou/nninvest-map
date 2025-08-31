
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogStats complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogStats"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="idCatalog" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *         &lt;element name="countSubscribe" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogStats", propOrder = {
    "idCatalog",
    "countSubscribe"
})
public class GetCatalogStats {

    @XmlElement(namespace = "")
    protected int idCatalog;
    @XmlElement(namespace = "")
    protected int countSubscribe;

    /**
     * Gets the value of the idCatalog property.
     * 
     */
    public int getIdCatalog() {
        return idCatalog;
    }

    /**
     * Sets the value of the idCatalog property.
     * 
     */
    public void setIdCatalog(int value) {
        this.idCatalog = value;
    }

    /**
     * Gets the value of the countSubscribe property.
     * 
     */
    public int getCountSubscribe() {
        return countSubscribe;
    }

    /**
     * Sets the value of the countSubscribe property.
     * 
     */
    public void setCountSubscribe(int value) {
        this.countSubscribe = value;
    }

}
