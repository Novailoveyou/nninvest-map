
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.JAXBElement;
import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElementRef;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for EhdCatalogStats complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="EhdCatalogStats"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="catalogId" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="fullName" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="technicalName" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="cntActiveObj" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="cntDelObj" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="cntNotSubscribe" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="cntError" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="cntGeoError" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "EhdCatalogStats", propOrder = {
    "catalogId",
    "fullName",
    "technicalName",
    "cntActiveObj",
    "cntDelObj",
    "cntNotSubscribe",
    "cntError",
    "cntGeoError"
})
public class EhdCatalogStats {

    @XmlElementRef(name = "catalogId", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> catalogId;
    @XmlElementRef(name = "fullName", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> fullName;
    @XmlElementRef(name = "technicalName", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> technicalName;
    @XmlElementRef(name = "cntActiveObj", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> cntActiveObj;
    @XmlElementRef(name = "cntDelObj", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> cntDelObj;
    @XmlElementRef(name = "cntNotSubscribe", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> cntNotSubscribe;
    @XmlElementRef(name = "cntError", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> cntError;
    @XmlElementRef(name = "cntGeoError", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> cntGeoError;

    /**
     * Gets the value of the catalogId property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCatalogId() {
        return catalogId;
    }

    /**
     * Sets the value of the catalogId property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCatalogId(JAXBElement<Integer> value) {
        this.catalogId = value;
    }

    /**
     * Gets the value of the fullName property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getFullName() {
        return fullName;
    }

    /**
     * Sets the value of the fullName property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setFullName(JAXBElement<String> value) {
        this.fullName = value;
    }

    /**
     * Gets the value of the technicalName property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getTechnicalName() {
        return technicalName;
    }

    /**
     * Sets the value of the technicalName property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setTechnicalName(JAXBElement<String> value) {
        this.technicalName = value;
    }

    /**
     * Gets the value of the cntActiveObj property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCntActiveObj() {
        return cntActiveObj;
    }

    /**
     * Sets the value of the cntActiveObj property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCntActiveObj(JAXBElement<Integer> value) {
        this.cntActiveObj = value;
    }

    /**
     * Gets the value of the cntDelObj property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCntDelObj() {
        return cntDelObj;
    }

    /**
     * Sets the value of the cntDelObj property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCntDelObj(JAXBElement<Integer> value) {
        this.cntDelObj = value;
    }

    /**
     * Gets the value of the cntNotSubscribe property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCntNotSubscribe() {
        return cntNotSubscribe;
    }

    /**
     * Sets the value of the cntNotSubscribe property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCntNotSubscribe(JAXBElement<Integer> value) {
        this.cntNotSubscribe = value;
    }

    /**
     * Gets the value of the cntError property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCntError() {
        return cntError;
    }

    /**
     * Sets the value of the cntError property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCntError(JAXBElement<Integer> value) {
        this.cntError = value;
    }

    /**
     * Gets the value of the cntGeoError property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getCntGeoError() {
        return cntGeoError;
    }

    /**
     * Sets the value of the cntGeoError property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setCntGeoError(JAXBElement<Integer> value) {
        this.cntGeoError = value;
    }

}
