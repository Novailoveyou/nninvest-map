
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.JAXBElement;
import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElementRef;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for EhdCatalogItem complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="EhdCatalogItem"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="id" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="isDeleted" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="isDeletedTmp" type="{http://www.w3.org/2001/XMLSchema}int" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="tehName" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="type" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="dictValue" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="value" type="{http://www.w3.org/2001/XMLSchema}anyType" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="groupValue" type="{http://ehd.mos.com/}EhdCatalogItems" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="act" type="{http://www.w3.org/2001/XMLSchema}string" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "EhdCatalogItem", propOrder = {
    "id",
    "isDeleted",
    "isDeletedTmp",
    "tehName",
    "type",
    "dictValue",
    "value",
    "groupValue",
    "act"
})
public class EhdCatalogItem {

    @XmlElementRef(name = "id", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> id;
    @XmlElementRef(name = "isDeleted", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> isDeleted;
    @XmlElementRef(name = "isDeletedTmp", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Integer> isDeletedTmp;
    @XmlElementRef(name = "tehName", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> tehName;
    @XmlElementRef(name = "type", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> type;
    @XmlElementRef(name = "dictValue", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> dictValue;
    @XmlElementRef(name = "value", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<Object> value;
    @XmlElementRef(name = "groupValue", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<EhdCatalogItems> groupValue;
    @XmlElementRef(name = "act", namespace = "http://ehd.mos.com/", type = JAXBElement.class, required = false)
    protected JAXBElement<String> act;

    /**
     * Gets the value of the id property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getId() {
        return id;
    }

    /**
     * Sets the value of the id property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setId(JAXBElement<String> value) {
        this.id = value;
    }

    /**
     * Gets the value of the isDeleted property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getIsDeleted() {
        return isDeleted;
    }

    /**
     * Sets the value of the isDeleted property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setIsDeleted(JAXBElement<Integer> value) {
        this.isDeleted = value;
    }

    /**
     * Gets the value of the isDeletedTmp property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public JAXBElement<Integer> getIsDeletedTmp() {
        return isDeletedTmp;
    }

    /**
     * Sets the value of the isDeletedTmp property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Integer }{@code >}
     *     
     */
    public void setIsDeletedTmp(JAXBElement<Integer> value) {
        this.isDeletedTmp = value;
    }

    /**
     * Gets the value of the tehName property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getTehName() {
        return tehName;
    }

    /**
     * Sets the value of the tehName property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setTehName(JAXBElement<String> value) {
        this.tehName = value;
    }

    /**
     * Gets the value of the type property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getType() {
        return type;
    }

    /**
     * Sets the value of the type property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setType(JAXBElement<String> value) {
        this.type = value;
    }

    /**
     * Gets the value of the dictValue property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getDictValue() {
        return dictValue;
    }

    /**
     * Sets the value of the dictValue property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setDictValue(JAXBElement<String> value) {
        this.dictValue = value;
    }

    /**
     * Gets the value of the value property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link Object }{@code >}
     *     
     */
    public JAXBElement<Object> getValue() {
        return value;
    }

    /**
     * Sets the value of the value property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link Object }{@code >}
     *     
     */
    public void setValue(JAXBElement<Object> value) {
        this.value = value;
    }

    /**
     * Gets the value of the groupValue property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link EhdCatalogItems }{@code >}
     *     
     */
    public JAXBElement<EhdCatalogItems> getGroupValue() {
        return groupValue;
    }

    /**
     * Sets the value of the groupValue property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link EhdCatalogItems }{@code >}
     *     
     */
    public void setGroupValue(JAXBElement<EhdCatalogItems> value) {
        this.groupValue = value;
    }

    /**
     * Gets the value of the act property.
     * 
     * @return
     *     possible object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public JAXBElement<String> getAct() {
        return act;
    }

    /**
     * Sets the value of the act property.
     * 
     * @param value
     *     allowed object is
     *     {@link JAXBElement }{@code <}{@link String }{@code >}
     *     
     */
    public void setAct(JAXBElement<String> value) {
        this.act = value;
    }

}
