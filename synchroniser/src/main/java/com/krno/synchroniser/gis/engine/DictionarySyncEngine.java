package com.krno.synchroniser.gis.engine;

import com.krno.synchroniser.Dictionaries;
import com.krno.synchroniser.Logger;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.generated.*;
import com.krno.synchroniser.gis.service.GisClientService;
import com.krno.synchroniser.map.entity.MunicipalityEntity;
import com.krno.synchroniser.map.repository.MunicipalityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class DictionarySyncEngine {

    @Autowired
    private GisClientService clientService;

    @Autowired
    private Logger log;

    @Autowired
    MunicipalityRepository municipalityRepository;

    @Autowired
    Dictionaries dictionaries;

    @Value("${gis.print-dictionaries}")
    protected Boolean enabled;

    public void getDictionaries() throws AuthException {

        List<MunicipalityEntity> municipalities = municipalityRepository.findAll();
        HashMap<String, Object> minicipality_dictionary = new HashMap<>();
        for(MunicipalityEntity municipality : municipalities){
            minicipality_dictionary.put(municipality.title.ru, municipality._id);
        }
        dictionaries.map.put("minicipality_dictionary", minicipality_dictionary);

        if(enabled) {
            System.out.println("--------------------------------------");
            EhdDictionaries disctionaries = clientService.getAllDict();
            for (EhdDictionary dict : disctionaries.getEhdDictionary()) {
                System.out.format("\t\t%s : %s : %s\n", dict.getId().getValue(), dict.getName().getValue(), dict.getTotal().getValue());

                EhdDictionaryItemsV2 items = clientService.getDictItemV2(dict.getId().getValue(), 0, 100);
                if (items == null || items.getEhdDictionaryItemV2() == null) {
                    System.out.format("IS NULL");
                    continue;
                }
                for (EhdDictionaryItemV2 item : items.getEhdDictionaryItemV2()) {
                    System.out.format("\t\t\t%s : %s : %s\n", item.getId().getValue(), item.getName().getValue(), item.getEnName().getValue());
                }
            }
            System.out.println("--------------------------------------");
        }
    }
}
