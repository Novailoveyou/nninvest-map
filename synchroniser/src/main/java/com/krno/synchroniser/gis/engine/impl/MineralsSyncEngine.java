package com.krno.synchroniser.gis.engine.impl;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.converters.impl.MineralsConverter;
import com.krno.synchroniser.gis.engine.BaseSyncEngine;
import com.krno.synchroniser.gis.generated.AuthException;
import com.krno.synchroniser.map.entity.MineralsEntity;
import com.krno.synchroniser.map.service.MapClientService;
import com.krno.synchroniser.map.service.impl.MapMineralsClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class MineralsSyncEngine extends BaseSyncEngine<MineralsEntity> {

    @Autowired
    MapMineralsClientService mapClientService;

    @Autowired
    MineralsConverter converter;

    @Autowired
    private Logger log;

    @Value("${gis.minerals.id-property-name}")
    String idPropertyName;

    @Value("${gis.minerals.title-property-name}")
    String titlePropertyName;

    @Value("${gis.minerals.catalog-id}")
    Integer catalogId;

    @Value("${gis.minerals.enabled}")
    protected Boolean enabled;

    @Value("${gis.minerals.sync-existing}")
    protected Boolean syncExisting;

    @Value("${gis.minerals.sync-new}")
    protected Boolean syncNew;

    @Value("${gis.minerals.default-status}")
    protected String status;

    @Override
    protected String getDefaultStatus() {
        return status;
    }

    @Override
    protected boolean isSyncNew() {
        return syncNew;
    }

    @Override
    protected boolean isSyncExisting() {
        return syncExisting;
    }

    @Override
    protected MineralsEntity getInstance() {
        return new MineralsEntity();
    }

    @Override
    protected BaseConverter<MineralsEntity> getConverter() {
        return converter;
    }

    @Override
    protected MapClientService<MineralsEntity> getMapClient() {
        return mapClientService;
    }

    @Override
    protected boolean isEnabled() {
        return enabled;
    }

    @Override
    protected Integer getCatalogId() {
        return this.catalogId;
    }

    @Override
    protected String getIdParameter() {
        return this.idPropertyName;
    }

    @Override
    public void sync() throws AuthException, IllegalAccessException {

        if (!isEnabled())
            return;

        log.message("--------- MINERALS ---------");
        super.sync();
    }

    @Override
    protected String getTitleParameter(){
        return this.titlePropertyName;
    }
}
