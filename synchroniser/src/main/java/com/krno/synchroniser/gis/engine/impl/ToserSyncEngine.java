package com.krno.synchroniser.gis.engine.impl;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.converters.impl.ToserConverter;
import com.krno.synchroniser.gis.engine.BaseSyncEngine;
import com.krno.synchroniser.gis.generated.AuthException;
import com.krno.synchroniser.map.entity.ToserEntity;
import com.krno.synchroniser.map.service.MapClientService;
import com.krno.synchroniser.map.service.impl.MapToserClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class ToserSyncEngine extends BaseSyncEngine<ToserEntity> {

    @Autowired
    MapToserClientService mapClientService;

    @Autowired
    ToserConverter converter;

    @Autowired
    private Logger log;

    @Value("${gis.environment.id-property-name}")
    String idPropertyName;

    @Value("${gis.environment.title-property-name}")
    String titlePropertyName;

    @Value("${gis.environment.catalog-id}")
    Integer catalogId;

    @Value("${gis.environment.enabled}")
    protected Boolean enabled;

    @Value("${gis.environment.sync-existing}")
    protected Boolean syncExisting;

    @Value("${gis.environment.sync-new}")
    protected Boolean syncNew;

    @Value("${gis.environment.default-status}")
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
    protected ToserEntity getInstance() {
        return new ToserEntity();
    }

    @Override
    protected BaseConverter<ToserEntity> getConverter() {
        return converter;
    }

    @Override
    protected MapClientService<ToserEntity> getMapClient() {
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

        log.message("--------- TOSER ---------");
        super.sync();
    }

    @Override
    protected String getTitleParameter(){
        return this.titlePropertyName;
    }
}

