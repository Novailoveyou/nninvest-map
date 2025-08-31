package com.krno.synchroniser.gis.service;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.gis.generated.*;
import com.krno.synchroniser.gis.requests.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.lang.Exception;
import java.lang.reflect.ParameterizedType;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import com.fasterxml.jackson.databind.ObjectMapper;

import javax.annotation.PostConstruct;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.xml.bind.*;

@Service
public class GisClientService implements Soap {

    @Value("${soap.url}")
    private String url;
    URI uri;

    @Value("${soap.username}")
    private String username;

    @Value("${soap.password}")
    private String password;

    @Autowired
    Logger log;

    private HttpClient client = HttpClient.newHttpClient();
    private ObjectMapper mapper = new ObjectMapper();
    private String boundary = "X-KRNO-BOUNDARY";
    private String pattern = "<[\\w\\d]*:Envelope[\\w\\s\\W]*>[\\n\\t]*<[\\w\\d]*:Body>([а-яА-Я\\w\\d\\W]*)<\\/[\\w\\d]*:Body>[\\n\\t]*<\\/[\\w\\d]*:Envelope[\\w\\s\\W]*>";

    @PostConstruct
    private void init() {
        uri = URI.create(url);
    }

    private String unpack(String response) {
        Pattern pattern = Pattern.compile(this.pattern);
        Matcher matcher = pattern.matcher(response);
        while (matcher.find()) {
            return matcher.group(1);
        }
        return null;
    }

    private <RequestType extends SoapRequestBody, ResponseType> ResponseType send(RequestType request,
            Class<ResponseType> responseType) {

        try {
            String requestData = new SoapRequest<>(request).toString();

            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(uri)
                    .header("Content-Type", "text/xml;charset=UTF-8")
                    // .header("Accept-Encoding", "gzip,deflate")
                    .header("SOAPAction", "")
                    .header("Username", username)
                    /*
                     * TODO: переделать на использование переменной окружения(когда пароль будет
                     * нормальным без шаблонного итерала)
                     */
                    .header("Password", "b[9=a^$LQt/GY-:}")
                    .header("User-Agent", "PostmanRuntime/7.41.1") // TODO написать нормальный user-agent
                    .POST(HttpRequest.BodyPublishers.ofString(requestData));

            HttpResponse<String> response = client.send(builder.build(), HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() / 100 == 2) {
                String content = unpack(response.body());
                // TODO разобраться с кодировкой gzip,deflate и поправить метод unpack
                // String content = response.body();
                JAXBContext jc = JAXBContext.newInstance(responseType);

                Unmarshaller unmarshaller = jc.createUnmarshaller();
                JAXBElement<ResponseType> result = (JAXBElement<ResponseType>) unmarshaller
                        .unmarshal(new ByteArrayInputStream(content.getBytes()));
                return result.getValue();
            }
        } catch (Exception ex) {
            log.error(ex.getMessage());
        }
        return null;
    }

    // --------------------------------------------------------
    @Override
    public EhdDictionaryItems getDictItem(Long dictionaryId, Integer start, Integer end, String elementId)
            throws AuthException {
        SoapDictItems itemsRequest = new SoapDictItems(dictionaryId, start, end, elementId);
        GetDictItemResponse response = send(itemsRequest, GetDictItemResponse.class);
        return response == null ? null : response.getEhdDictionaryItems();
    }

    // --------------------------------------------------------
    @Override
    public EhdCatalogs getCatalogList(Boolean isAccumulated) {

        SoapCatalogListRequest itemsRequest = new SoapCatalogListRequest(isAccumulated);
        GetCatalogListResponse response = send(itemsRequest, GetCatalogListResponse.class);
        return response == null ? null : response.getEhdCatalogs();
    }

    // --------------------------------------------------------
    @Override
    public EhdCatalogStats getCatalogStats(int idCatalog, int countSubscribe) throws AuthException {
        return null;
    }

    @Override
    public EhdDictionaries getAllDict() throws AuthException {
        SoapAllDictRequest itemsRequest = new SoapAllDictRequest();
        GetAllDictResponse response = send(itemsRequest, GetAllDictResponse.class);
        return response == null ? null : response.getEhdDictionaries();
    }

    @Override
    public EhdAttrSpecNew getCatalogSpecNew(int idCatalog, Boolean isAccumulated, Boolean getResponsible)
            throws AuthException {
        return null;
    }

    public EhdCatalogItems getCatalogItems(Integer catalogId,
            int start,
            int end) throws AuthException {
        return getCatalogItems(
                catalogId,
                start,
                end,
                false,
                false,
                0,
                null,
                0,
                false,
                false,
                null,
                true);
    }

    @Override
    public EhdCatalogItems getCatalogItems(int idCatalog,
            int start,
            int end,
            boolean getFullSpec,
            boolean hideDeleted,
            Integer idGlobalObject,
            String filters,
            Integer idParentCatalog,
            Boolean isAccumulated,
            Boolean showComplex,
            String status,
            Boolean fetchGeodata) throws AuthException {

        SoapItemsRequest itemsRequest = new SoapItemsRequest(idCatalog, start, end);
        GetCatalogItemsResponse response = send(itemsRequest, GetCatalogItemsResponse.class);
        return response == null ? null : response.getEhdCatalogItemsset();
    }

    @Override
    public EhdCatalogItems getCatalogItemsNew(Integer idCatalog, Integer globalId, String systemObjectId,
            Boolean isAccumulated) throws AuthException {
        return null;
    }

    @Override
    public SetDataInResult2 setDataInQueue(String xml) throws Exception_Exception {
        return null;
    }

    @Override
    public SetDataInQueueResult setDataInResult(String requestId) throws Exception_Exception {
        return null;
    }

    @Override
    public List<ResultInfo> setDataIn(String xml) throws Exception_Exception {
        return null;
    }

    @Override
    public String generateXmlByCatalogId(List<Integer> catalogId) throws Exception_Exception {
        return null;
    }

    @Override
    public EhdDictionaryItemsV2 getDictItemV2(Long dictionaryId, Integer start, Integer end) throws AuthException {
        SoapDictItemsV2 itemsRequest = new SoapDictItemsV2(dictionaryId, start, end);
        GetDictItemV2Response response = send(itemsRequest, GetDictItemV2Response.class);
        return response == null ? null : response.getEhdDictionaryItemsV2();
    }

    @Override
    public EhdAttrSpec getCatalogSpec(int idCatalog, Boolean isAccumulated, Boolean getResponsible)
            throws AuthException {
        return null;
    }
}
