
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogSpecNew complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogSpecNew"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="idCatalog" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *         &lt;element name="isAccumulated" type="{http://www.w3.org/2001/XMLSchema}boolean" minOccurs="0"/&gt;
 *         &lt;element name="getResponsible" type="{http://www.w3.org/2001/XMLSchema}boolean" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogSpecNew", propOrder = {
    "idCatalog",
    "isAccumulated",
    "getResponsible"
})
public class GetCatalogSpecNew {

    @XmlElement(namespace = "")
    protected int idCatalog;
    @XmlElement(namespace = "")
    protected Boolean isAccumulated;
    @XmlElement(namespace = "")
    protected Boolean getResponsible;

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
     * Gets the value of the isAccumulated property.
     * 
     * @return
     *     possible object is
     *     {@link Boolean }
     *     
     */
    public Boolean isIsAccumulated() {
        return isAccumulated;
    }

    /**
     * Sets the value of the isAccumulated property.
     * 
     * @param value
     *     allowed object is
     *     {@link Boolean }
     *     
     */
    public void setIsAccumulated(Boolean value) {
        this.isAccumulated = value;
    }

    /**
     * Gets the value of the getResponsible property.
     * 
     * @return
     *     possible object is
     *     {@link Boolean }
     *     
     */
    public Boolean isGetResponsible() {
        return getResponsible;
    }

    /**
     * Sets the value of the getResponsible property.
     * 
     * @param value
     *     allowed object is
     *     {@link Boolean }
     *     
     */
    public void setGetResponsible(Boolean value) {
        this.getResponsible = value;
    }

}
