
package com.krno.synchroniser.gis.generated;

import java.util.ArrayList;
import java.util.List;
import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for EhdAttrSpecNew complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="EhdAttrSpecNew"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="count" type="{http://www.w3.org/2001/XMLSchema}long" form="qualified"/&gt;
 *         &lt;element name="ehdCommonAttribute" type="{http://ehd.mos.com/}EhdCommonAttributeNew" maxOccurs="unbounded" minOccurs="0" form="qualified"/&gt;
 *         &lt;element name="ehdException" type="{http://ehd.mos.com/}EhdException" maxOccurs="unbounded" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "EhdAttrSpecNew", propOrder = {
    "count",
    "ehdCommonAttribute",
    "ehdException"
})
public class EhdAttrSpecNew {

    protected long count;
    @XmlElement(nillable = true)
    protected List<EhdCommonAttributeNew> ehdCommonAttribute;
    @XmlElement(nillable = true)
    protected List<EhdException> ehdException;

    /**
     * Gets the value of the count property.
     * 
     */
    public long getCount() {
        return count;
    }

    /**
     * Sets the value of the count property.
     * 
     */
    public void setCount(long value) {
        this.count = value;
    }

    /**
     * Gets the value of the ehdCommonAttribute property.
     * 
     * <p>
     * This accessor method returns a reference to the live list,
     * not a snapshot. Therefore any modification you make to the
     * returned list will be present inside the JAXB object.
     * This is why there is not a <CODE>set</CODE> method for the ehdCommonAttribute property.
     * 
     * <p>
     * For example, to add a new item, do as follows:
     * <pre>
     *    getEhdCommonAttribute().add(newItem);
     * </pre>
     * 
     * 
     * <p>
     * Objects of the following type(s) are allowed in the list
     * {@link EhdCommonAttributeNew }
     * 
     * 
     */
    public List<EhdCommonAttributeNew> getEhdCommonAttribute() {
        if (ehdCommonAttribute == null) {
            ehdCommonAttribute = new ArrayList<EhdCommonAttributeNew>();
        }
        return this.ehdCommonAttribute;
    }

    /**
     * Gets the value of the ehdException property.
     * 
     * <p>
     * This accessor method returns a reference to the live list,
     * not a snapshot. Therefore any modification you make to the
     * returned list will be present inside the JAXB object.
     * This is why there is not a <CODE>set</CODE> method for the ehdException property.
     * 
     * <p>
     * For example, to add a new item, do as follows:
     * <pre>
     *    getEhdException().add(newItem);
     * </pre>
     * 
     * 
     * <p>
     * Objects of the following type(s) are allowed in the list
     * {@link EhdException }
     * 
     * 
     */
    public List<EhdException> getEhdException() {
        if (ehdException == null) {
            ehdException = new ArrayList<EhdException>();
        }
        return this.ehdException;
    }

}
