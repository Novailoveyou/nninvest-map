package com.krno.synchroniser.gis.engine;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.ISyncEngine;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.map.entity.ObjectEntity;
import com.krno.synchroniser.map.service.MapClientService;
import com.krno.synchroniser.gis.generated.AuthException;
import com.krno.synchroniser.gis.generated.EhdCatalogItem;
import com.krno.synchroniser.gis.generated.EhdCatalogItems;
import com.krno.synchroniser.gis.generated.EhdCatalogRow;
import com.krno.synchroniser.gis.service.GisClientService;
import com.krno.synchroniser.storage.entity.HashEntity;
import com.krno.synchroniser.storage.service.StorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import com.krno.synchroniser.Utils;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

public abstract class BaseSyncEngine<MapType extends ObjectEntity>  implements ISyncEngine {

    @Autowired
    private GisClientService clientService;

    @Autowired
    private StorageService storageService;

    @Value("${gis.granularity}")
    private Integer granularity;

    @Autowired
    private Logger log;

    HashMap<String, Object> props = new HashMap<>();

    //-------------------------------------------------
    @Override
    public void sync() throws AuthException, IllegalAccessException {


        Integer count = 0, savedCount = 0, ignoredCount = 0, updatedCount = 0;
        EhdCatalogItems items = null;
        do {
            items = clientService.getCatalogItems(this.getCatalogId(), count, count + granularity);
            BaseConverter<MapType> converter = getConverter();

            log.debug("\tConverting:");
            for (EhdCatalogRow row : items.getEhdCatalogItem()) {
                try{
                    HashMap<String, Object> properties = convertItem(row);
                    //properties.put(getTitleParameter(), "4" + properties.get(getTitleParameter()));
                    //--------------
                    Integer gisId = (Integer) properties.get(this.getIdParameter());
                    HashEntity storedHash = storageService.getHashObject(gisId);
                    Integer gisHash = storedHash != null ? storedHash.gisHash : null;
                    String mapId = storedHash != null ? storedHash.mapId : null;
                    Integer currentHash = converter.getHash(properties);

                    if (gisHash != null && currentHash.equals(gisHash)) {
                        log.debug("\t\tIGNORE        : %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                        ignoredCount++;
                        continue;
                    }

                    //--------------
                    MapType mapEntity = converter.toMapEntity(properties);
                    MapClientService<MapType> mapClientService = getMapClient();
                    MapClientService.Item saved = mapClientService.exists(mapId, properties);

                    if (gisHash == null) {
                        if (saved == null) {
                            if (isSyncNew()) {
                                log.debug("\t\tSAVE          : %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                                mapEntity.status = getDefaultStatus();
                                saved = mapClientService.save(mapEntity);
                                storageService.save(saved.id, saved.hash, gisId, currentHash);
                                savedCount++;

                                //for(Map.Entry<String, Object> entry : properties.entrySet())
                                //    System.out.println(entry.getKey() + " : " + entry.getValue());
                            }
                            else {
                                log.debug("\t\tIGNORE(EXISTS): %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                                ignoredCount++;
                            }
                        }
                        else {
                            if (isSyncExisting()) {
                                log.debug("\t\tFIND-UPDATE   : %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                                saved = mapClientService.update(saved.id, properties);
                                storageService.save(saved.id, saved.hash, gisId, currentHash);
                                updatedCount++;
                            }
                            else {
                                log.debug("\t\tIGNORE(EXISTS): %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                                ignoredCount++;
                            }
                        }
                    }
                    else if (!gisHash.equals(currentHash)) {
                        if (isSyncExisting()) {
                            log.debug("\t\tUPDATE        :%s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                            if(saved != null)
                                saved = mapClientService.update(saved.id, properties);
                            else{
                                mapEntity.status = getDefaultStatus();
                                saved = mapClientService.save(mapEntity);
                            }
                            storageService.save(saved.id, saved.hash, gisId, currentHash);
                            updatedCount++;
                        }
                        else {
                            log.debug("\t\tIGNORE(EXISTS): %s - %s", properties.get("global_id"), properties.get(getTitleParameter()));
                            ignoredCount++;
                        }
                    }
                }
                catch(Exception ex){
                    log.error("\tGIS: Error item syncronisation");
                }
            }
            count += items.getEhdCatalogItem().size();
        }
        while(items.getEhdCatalogItem().size() >= granularity);

        log.debug("\n\t\tCount items: " + count);
        log.debug("\t\t\tSaved  :\t\t" + savedCount);
        log.debug("\t\t\tUpdated:\t\t" + updatedCount);
        log.debug("\t\t\tIgnored:\t\t" + ignoredCount);
    }

    //-------------------------------------------------
    protected abstract MapType getInstance();
    protected abstract String getDefaultStatus();
    protected abstract BaseConverter<MapType> getConverter();
    protected abstract MapClientService<MapType> getMapClient();
    protected abstract boolean isEnabled();
    protected abstract Integer getCatalogId();
    protected abstract String getIdParameter();
    protected abstract String getTitleParameter();
    protected abstract boolean isSyncExisting();
    protected abstract boolean isSyncNew();

    //-------------------------------------------------
    protected HashMap<String, Object> convertItem(EhdCatalogRow row){

        HashMap<String, Object> properties = new HashMap<>();
        for(EhdCatalogItem item : row.getEhdCatalogAttr()) {
            if(item.getValue() != null) {
                Object value = item.getValue().getValue();
                if(value instanceof BigDecimal)
                    value = ((BigDecimal)value).intValue();
                properties.put(item.getTehName().getValue(), value);
            }
        }
        return properties;
    }
}
