package com.krno.synchroniser;

import com.krno.synchroniser.map.service.MapSyncService;
import com.krno.synchroniser.gis.service.GisSyncService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Timer;
import java.util.TimerTask;

@Component
public class Syncroniser {

    @Value("${service.timeout}")
    private String timeout = "01:00:00";

    @Value("${service.map-to-gis}")
    private Boolean mapToGis = false;

    @Value("${service.gis-to-map}")
    private Boolean gisToMap = false;

    @Autowired
    MapSyncService mapSyncService;

    @Autowired
    GisSyncService gisSyncService;

    @Autowired
    Logger log;

    public void start(){

        Integer period = convertPeriod(timeout);
        mapSyncService.init();

        log.debug("\t\tSync period is %s (%s)", timeout, period);
        new Timer().schedule(new TimerTask() {
            @Override
            public void run() {
                log.message("--------------- START GIS SYNC ITERATION ---------------");
                if(mapToGis) mapSyncService.sync();
                if(gisToMap) gisSyncService.sync();
                log.message("--------------- END GIS SYNC ITERATION ---------------");
            }
        }, 0, period);
    }

    //------------------------------------------------------------
    public static Integer convertPeriod(String value){
        String[] parts = value.split(":");
        if(parts.length == 1)
            return Integer.parseInt(parts[0]);

        if(parts.length > 5) {
            return Integer.parseInt(parts[0]);
        }

        Integer result = 0, multi = 1;
        Integer length = parts.length - 1;
        for(int iter = 0; iter <= length ; iter++){
            switch (iter){
                case 1: multi = multi * 60; break;
                case 2: multi = multi * 24; break;
                case 3: multi = multi * 30; break;
                case 4: multi = multi * 12; break;
            }
            result += Integer.parseInt(parts[length - iter]) * multi;
        }
        return result * 1000;
    }
}
