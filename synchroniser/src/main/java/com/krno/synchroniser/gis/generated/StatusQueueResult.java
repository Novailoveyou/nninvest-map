
package com.krno.synchroniser.gis.generated;

import javax.xml.bind.annotation.XmlEnum;
import javax.xml.bind.annotation.XmlType;


/**
 * <p>Java class for statusQueueResult.
 * 
 * <p>The following schema fragment specifies the expected content contained within this class.
 * <p>
 * <pre>
 * &lt;simpleType name="statusQueueResult"&gt;
 *   &lt;restriction base="{http://www.w3.org/2001/XMLSchema}string"&gt;
 *     &lt;enumeration value="WAITING"/&gt;
 *     &lt;enumeration value="PROGRESS"/&gt;
 *     &lt;enumeration value="DONE"/&gt;
 *     &lt;enumeration value="INVALID_REQUEST_ID"/&gt;
 *     &lt;enumeration value="ERROR"/&gt;
 *   &lt;/restriction&gt;
 * &lt;/simpleType&gt;
 * </pre>
 * 
 */
@XmlType(name = "statusQueueResult")
@XmlEnum
public enum StatusQueueResult {

    WAITING,
    PROGRESS,
    DONE,
    INVALID_REQUEST_ID,
    ERROR;

    public String value() {
        return name();
    }

    public static StatusQueueResult fromValue(String v) {
        return valueOf(v);
    }

}
