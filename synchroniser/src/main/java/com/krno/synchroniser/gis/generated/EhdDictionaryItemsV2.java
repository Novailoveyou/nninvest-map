
package com.krno.synchroniser.gis.generated;

import java.util.ArrayList;
import java.util.List;
import javax.xml.bind.annotation.XmlAccessType;
import javax.xml.bind.annotation.XmlAccessorType;
import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for EhdDictionaryItemsV2 complex type.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * 
 * <pre>
 * &lt;complexType name="EhdDictionaryItemsV2"&gt;
 *   &lt;complexContent&gt;
 *     &lt;restriction base="{http://www.w3.org/2001/XMLSchema}anyType"&gt;
 *       &lt;sequence&gt;
 *         &lt;element name="ehdDictionaryItemV2" type="{http://ehd.mos.com/}EhdDictionaryItemV2" maxOccurs="unbounded" minOccurs="0" form="qualified"/&gt;
 *       &lt;/sequence&gt;
 *     &lt;/restriction&gt;
 *   &lt;/complexContent&gt;
 * &lt;/complexType&gt;
 * </pre>
 * 
 * 
 */
@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "EhdDictionaryItemsV2", propOrder = {
    "ehdDictionaryItemV2"
})
public class EhdDictionaryItemsV2 {

    @XmlElement(nillable = true)
    protected List<EhdDictionaryItemV2> ehdDictionaryItemV2;

    /**
     * Gets the value of the ehdDictionaryItemV2 property.
     * 
     * <p>
     * This accessor method returns a reference to the live list,
     * not a snapshot. Therefore any modification you make to the
     * returned list will be present inside the JAXB object.
     * This is why there is not a <CODE>set</CODE> method for the ehdDictionaryItemV2 property.
     * 
     * <p>
     * For example, to add a new item, do as follows:
     * <pre>
     *    getEhdDictionaryItemV2().add(newItem);
     * </pre>
     * 
     * 
     * <p>
     * Objects of the following type(s) are allowed in the list
     * {@link EhdDictionaryItemV2 }
     * 
     * 
     */
    public List<EhdDictionaryItemV2> getEhdDictionaryItemV2() {
        if (ehdDictionaryItemV2 == null) {
            ehdDictionaryItemV2 = new ArrayList<EhdDictionaryItemV2>();
        }
        return this.ehdDictionaryItemV2;
    }

}
