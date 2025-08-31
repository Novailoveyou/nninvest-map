package com.krno.synchroniser.gis.engine.impl;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.converters.impl.InvestmentConverter;
import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.engine.BaseSyncEngine;
import com.krno.synchroniser.gis.generated.AuthException;
import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.service.MapClientService;
import com.krno.synchroniser.map.service.impl.MapInvestmentClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class InvestmentSyncEngine extends BaseSyncEngine<InvestEntity> {

    @Autowired
    MapInvestmentClientService mapClientService;

    @Autowired
    private Logger log;

    @Autowired
    InvestmentConverter converter;

    @Value("${gis.investments.enabled}")
    protected Boolean enabled;

    @Value("${gis.investments.id-property-name}")
    String idPropertyName;

    @Value("${gis.investments.title-property-name}")
    String titlePropertyName;

    @Value("${gis.investments.catalog-id}")
    Integer catalogId;

    @Value("${gis.investments.sync-existing}")
    protected Boolean syncExisting;

    @Value("${gis.investments.sync-new}")
    protected Boolean syncNew;

    @Value("${gis.investments.default-status}")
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
    protected InvestEntity getInstance() {
        return new InvestEntity();
    }

    @Override
    protected BaseConverter<InvestEntity> getConverter() {
        return converter;
    }

    @Override
    protected MapClientService<InvestEntity> getMapClient() {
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
    protected String getTitleParameter(){
        return this.titlePropertyName;
    }

    @Override
    public void sync() throws AuthException, IllegalAccessException {

        if (!isEnabled())
            return;

        log.message("--------- INVESTMENTS ---------");
        super.sync();
    }
}
