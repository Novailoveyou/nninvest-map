package com.krno.synchroniser.gis.service;

import com.krno.synchroniser.Logger;
import com.krno.synchroniser.ISyncEngine;
import com.krno.synchroniser.gis.engine.DictionarySyncEngine;
import com.krno.synchroniser.gis.engine.impl.ToserSyncEngine;
import com.krno.synchroniser.gis.engine.impl.InvestmentSyncEngine;
import com.krno.synchroniser.gis.engine.impl.MineralsSyncEngine;
import com.krno.synchroniser.gis.generated.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class GisSyncService implements ISyncEngine {

    @Autowired
    InvestmentSyncEngine InvestmentSyncEngine;

    @Autowired
    MineralsSyncEngine mineralsSyncEngine;

    @Autowired
    ToserSyncEngine toserSyncEngine;

    @Autowired
    DictionarySyncEngine dictionarySyncEngine;

    @Autowired
    Logger log;

    @Override
    public void sync() {

        try {   dictionarySyncEngine.getDictionaries();    }
        catch (AuthException ex){
            log.error("\tGIS: Investment sync exception", ex.getMessage());}

        try {
            InvestmentSyncEngine.sync();
        }
        catch (AuthException | IllegalAccessException ex){
            log.error("\tGIS: Investment sync exception", ex.getMessage());}

        try {
            mineralsSyncEngine.sync();
        }
        catch (AuthException | IllegalAccessException ex){
            log.error("\tGIS: Minerals sync exception", ex.getMessage());}

        try {
            toserSyncEngine.sync();
        }
        catch (AuthException | IllegalAccessException ex){
            log.error("\tGIS: Environment sync exception", ex.getMessage());}
    }
}
