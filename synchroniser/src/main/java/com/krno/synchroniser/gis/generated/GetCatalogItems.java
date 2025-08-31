
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for getCatalogItems complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="getCatalogItems"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="idCatalog" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *         &lt;element name="start" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *         &lt;element name="end" type="{http://www.w3.org/2001/XMLSchema}int"/&gt;
 *         &lt;element name="getFullSpec" type="{http://www.w3.org/2001/XMLSchema}boolean"/&gt;
 *         &lt;element name="hideDeleted" type="{http://www.w3.org/2001/XMLSchema}boolean"/&gt;
 *         &lt;element name="idGlobalObject" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0"/&gt;
 *         &lt;element name="filters" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0"/&gt;
 *         &lt;element name="idParentCatalog" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0"/&gt;
 *         &lt;element name="isAccumulated" type="{http://www.w3.org/2001/XMLSchema}boolean" minOccurs="0"/&gt;
 *         &lt;element name="showComplex" type="{http://www.w3.org/2001/XMLSchema}boolean" minOccurs="0"/&gt;
 *         &lt;element name="status" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0"/&gt;
 *         &lt;element name="fetchGeodata" type="{http://www.w3.org/2001/XMLSchema}boolean" minOccurs="0"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "getCatalogItems", propOrder = {
    "idCatalog",
    "start",
    "end",
    "getFullSpec",
    "hideDeleted",
    "idGlobalObject",
    "filters",
    "idParentCatalog",
    "isAccumulated",
    "showComplex",
    "status",
    "fetchGeodata"
})
public class GetCatalogItems {

    @XmlElement(namespace = "")
    protected int idCatalog;
    @XmlElement(namespace = "")
    protected int start;
    @XmlElement(namespace = "")
    protected int end;
    @XmlElement(namespace = "")
    protected boolean getFullSpec;
    @XmlElement(namespace = "")
    protected boolean hideDeleted;
    @XmlElement(namespace = "")
    protected Integer idGlobalObject;
    @XmlElement(namespace = "")
    protected String filters;
    @XmlElement(namespace = "")
    protected Integer idParentCatalog;
    @XmlElement(namespace = "")
    protected Boolean isAccumulated;
    @XmlElement(namespace = "")
    protected Boolean showComplex;
    @XmlElement(namespace = "")
    protected String status;
    @XmlElement(namespace = "")
    protected Boolean fetchGeodata;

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
     * Gets the value of the start property.
     * 
     */
    public int getStart() {
        return start;
    }

    /**
     * Sets the value of the start property.
     * 
     */
    public void setStart(int value) {
        this.start = value;
    }

    /**
     * Gets the value of the end property.
     * 
     */
    public int getEnd() {
        return end;
    }

    /**
     * Sets the value of the end property.
     * 
     */
    public void setEnd(int value) {
        this.end = value;
    }

    /**
     * Gets the value of the getFullSpec property.
     * 
     */
    public boolean isGetFullSpec() {
        return getFullSpec;
    }

    /**
     * Sets the value of the getFullSpec property.
     * 
     */
    public void setGetFullSpec(boolean value) {
        this.getFullSpec = value;
    }

    /**
     * Gets the value of the hideDeleted property.
     * 
     */
    public boolean isHideDeleted() {
        return hideDeleted;
    }

    /**
     * Sets the value of the hideDeleted property.
     * 
     */
    public void setHideDeleted(boolean value) {
        this.hideDeleted = value;
    }

    /**
     * Gets the value of the idGlobalObject property.
     * 
     * @return
     *     possible object is
     *     {@link Integer }
     *     
     */
    public Integer getIdGlobalObject() {
        return idGlobalObject;
    }

    /**
     * Sets the value of the idGlobalObject property.
     * 
     * @param value
     *     allowed object is
     *     {@link Integer }
     *     
     */
    public void setIdGlobalObject(Integer value) {
        this.idGlobalObject = value;
    }

    /**
     * Gets the value of the filters property.
     * 
     * @return
     *     possible object is
     *     {@link String }
     *     
     */
    public String getFilters() {
        return filters;
    }

    /**
     * Sets the value of the filters property.
     * 
     * @param value
     *     allowed object is
     *     {@link String }
     *     
     */
    public void setFilters(String value) {
        this.filters = value;
    }

    /**
     * Gets the value of the idParentCatalog property.
     * 
     * @return
     *     possible object is
     *     {@link Integer }
     *     
     */
    public Integer getIdParentCatalog() {
        return idParentCatalog;
    }

    /**
     * Sets the value of the idParentCatalog property.
     * 
     * @param value
     *     allowed object is
     *     {@link Integer }
     *     
     */
    public void setIdParentCatalog(Integer value) {
        this.idParentCatalog = value;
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
     * Gets the value of the showComplex property.
     * 
     * @return
     *     possible object is
     *     {@link Boolean }
     *     
     */
    public Boolean isShowComplex() {
        return showComplex;
    }

    /**
     * Sets the value of the showComplex property.
     * 
     * @param value
     *     allowed object is
     *     {@link Boolean }
     *     
     */
    public void setShowComplex(Boolean value) {
        this.showComplex = value;
    }

    /**
     * Gets the value of the status property.
     * 
     * @return
     *     possible object is
     *     {@link String }
     *     
     */
    public String getStatus() {
        return status;
    }

    /**
     * Sets the value of the status property.
     * 
     * @param value
     *     allowed object is
     *     {@link String }
     *     
     */
    public void setStatus(String value) {
        this.status = value;
    }

    /**
     * Gets the value of the fetchGeodata property.
     * 
     * @return
     *     possible object is
     *     {@link Boolean }
     *     
     */
    public Boolean isFetchGeodata() {
        return fetchGeodata;
    }

    /**
     * Sets the value of the fetchGeodata property.
     * 
     * @param value
     *     allowed object is
     *     {@link Boolean }
     *     
     */
    public void setFetchGeodata(Boolean value) {
        this.fetchGeodata = value;
    }

}
