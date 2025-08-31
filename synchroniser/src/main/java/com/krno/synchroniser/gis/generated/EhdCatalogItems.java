
package com.krno.synchroniser.gis.generated;

import java.util.ArrayList;
import java.util.List;
import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for EhdCatalogItems complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="EhdCatalogItems"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="ehdCatalogItem" type="{http://ehd.mos.com/}EhdCatalogRow" maxOccurs="unbounded" minOccurs="0" form="qualified"/&gt;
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
@XmlType(name = "EhdCatalogItems", propOrder = {
    "ehdCatalogItem",
    "ehdException"
})
public class EhdCatalogItems {

    @XmlElement(nillable = true)
    protected List<EhdCatalogRow> ehdCatalogItem;
    @XmlElement(nillable = true)
    protected List<EhdException> ehdException;

    /**
     * Gets the value of the ehdCatalogItem property.
     * 
     * <p>
     * This accessor method returns a reference to the live list,
     * not a snapshot. Therefore any modification you make to the
     * returned list will be present inside the JAXB object.
     * This is why there is not a <CODE>set</CODE> method for the ehdCatalogItem property.
     * 
     * <p>
     * For example, to add a new item, do as follows:
     * <pre>
     *    getEhdCatalogItem().add(newItem);
     * </pre>
     * 
     * 
     * <p>
     * Objects of the following type(s) are allowed in the list
     * {@link EhdCatalogRow }
     * 
     * 
     */
    public List<EhdCatalogRow> getEhdCatalogItem() {
        if (ehdCatalogItem == null) {
            ehdCatalogItem = new ArrayList<EhdCatalogRow>();
        }
        return this.ehdCatalogItem;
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
