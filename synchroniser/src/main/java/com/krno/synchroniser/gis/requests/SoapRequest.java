package com.krno.synchroniser.gis.requests;

public class SoapRequest<BodyType extends SoapRequestBody> {

    String pattern =
            "<x:Envelope\n" +
            "    xmlns:x=\"http://schemas.xmlsoap.org/soap/envelope/\"\n" +
            "    xmlns:ehd =\"http://ehd.mos.com/\">\n" +
            "    <x:Header/>\n" +
            "    <x:Body>" +
            "       %s" +
            "    </x:Body>\n" +
            "</x:Envelope>";

    BodyType body;

    public SoapRequest(BodyType body){
        this.body = body;
    }

    @Override
    public String toString(){
        return String.format(pattern, body.toString());
    }
}
