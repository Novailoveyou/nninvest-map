package com.krno.synchroniser.converters.impl;

import com.krno.synchroniser.converters.BaseConverter;
import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.map.entity.InvestEntity;
import com.krno.synchroniser.map.entity.LanguageItem;
import com.krno.synchroniser.map.entity.Parameter;
import com.krno.synchroniser.map.entity.ToserEntity;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Component
public class InvestmentConverter extends BaseConverter<InvestEntity> {

    @Override
    protected InvestEntity getInstance() {
        return new InvestEntity();
    }

    @Override
    public InvestEntity toMapEntity(HashMap<String, Object> properties) throws IllegalAccessException {
        InvestEntity item = super.toMapEntity(properties);

        convertType(item, properties);
        for(Field field : item.getClass().getDeclaredFields()){
            if(field.isAnnotationPresent(GisExclude.class)){
                GisField[] annotations = field.getAnnotationsByType(GisField.class);
                if(field.getName().equals("features") ||
                        field.getName().equals("taxes")) {
                    List<Parameter> features = new ArrayList<>();
                    for (GisField annotation : annotations) {
                        Object value = properties.get(annotation.name());
                        String proprtyValue = value != null ? value.toString() : "";
                        Parameter feature = new Parameter();
                        feature.name = new LanguageItem<String>(annotation.title(), null, null);
                        feature.value = new LanguageItem<String>(proprtyValue, null, null);
                        features.add(feature);
                    }
                    try {
                        field.set(item, features);
                    } catch (IllegalAccessException ex) {
                        log.error("\tGIS: Conversion exception: %s", ex.getMessage());
                    }
                }
            }
        }
        return item;
    }

    // PROPERTY : Инвестиционные площадки : 731c7664-7658-4c71-b6ac-022931515909
    //      Производственные помещения : cf21d4cb-5c77-4dab-b6ac-30bc96c1a374
    //      Земельные участки : f704e93-7658-48a1-b1e3-9ae62763c758
    //      Индустриальные парки : 3e87862c-8a25-4ad4-96c3-3d4e7946e5c2
    //      Площадки на ТОСЭР : d798b91b-a274-4ec2-a2c5-4e1d506c6408
    //      Площадки на ОЭЗ : 53cb8be5-df8a-4a91-9ae1-26a7f78b69dd
    // TASED : ТОСЭР : 7b490cb0-4fab-45a3-ab12-13415ddadb21
    //      ТОСЭР : 2cb77e4d-f9e5-412b-ad47-68dd18efaca5
    // ОЭЗ : 8352978a-edc1-41c3-a306-969eeb2831f4
    //      ОЭЗ : 9bd4e483-6ca3-48df-8b88-cdaabdbb85f0
    // BUSINESS_INCUBATORS : Бизнес-инкубаторы : be58ea43-beba-459d-b4d4-46ba6b383b45
    //      Бизнес-инкубаторы : 0fa25043-521d-4c83-9b7b-f80e14110dee
    // CLUSTER_DEVELOPMENT : Центры кластерного развития : 278c706f-547a-4303-a080-8e242a38b32f
    //      Центры кластерного развития : 288f3b1b-4116-4123-b74c-18548cc6611b
    // Инвестиционные проекты: 3e87862c-0fc0-4dрb-9196-bcefd83bd3a1
    private void convertType(InvestEntity item, HashMap<String, Object> properties){

        String type = null;
        String category = null;
        Object formatValue = properties.get("format_site_MAPS");
        type = "PROPERTY";
        if(formatValue != null){
            Object distaxValue = properties.get("support_infrastructure_object_MAPS");
            switch (formatValue.toString()){
                case "1":   // Помещение
                    category = "cf21d4cb-5c77-4dab-b6ac-30bc96c1a374";
                    switch (distaxValue.toString()){
                        case "2":   // Промышленные зоны
                        case "3":   // Промплощадка
                        case "10":  // Без льгот
                            category = "cf21d4cb-5c77-4dab-b6ac-30bc96c1a374";
                            break;
                        case "11":  // Промышленный кластер
                        case "4":   // Технопарк
                            type = "CLUSTER_DEVELOPMENT";
                            category = "288f3b1b-4116-4123-b74c-18548cc6611b";
                            break;
                        case "5":   // Бизнес-инкубатор
                            type = "BUSINESS_INCUBATORS";
                            category = "0fa25043-521d-4c83-9b7b-f80e14110dee";
                            break;
                        case "6":   // Индустриальный парк
                        case "7":   // Логистический парк
                        case "8":   // Агропромышленный парк
                            category = "3e87862c-8a25-4ad4-96c3-3d4e7946e5c2";
                            break;
                        case "9":   // Инновационный научно-технический центр
                            category = "d798b91b-a274-4ec2-a2c5-4e1d506c6408";
                            break;
                        case "1":   // Игорная зона
                        case "12":  // Туристско-рекреационный кластер
                            category = "cf21d4cb-5c77-4dab-b6ac-30bc96c1a374";
                            break;
                    }
                    break;
                case "2":   // Земельный участок
                    category = "f704e93-7658-48a1-b1e3-9ae62763c758";
                    switch (distaxValue.toString()){
                        case "11":  // Промышленный кластер
                        case "4":   // Технопарк
                            type = "CLUSTER_DEVELOPMENT";
                            category = "288f3b1b-4116-4123-b74c-18548cc6611b";
                            break;
                        case "5":   // Бизнес-инкубатор
                            type = "BUSINESS_INCUBATORS";
                            category = "0fa25043-521d-4c83-9b7b-f80e14110dee";
                            break;
                        case "6":   // Индустриальный парк
                        case "7":   // Логистический парк
                        case "8":   // Агропромышленный парк
                            type = "PROPERTY";
                            category = "3e87862c-8a25-4ad4-96c3-3d4e7946e5c2";
                            break;
                        case "9":   // Инновационный научно-технический центр
                            type = "PROPERTY";
                            category = "d798b91b-a274-4ec2-a2c5-4e1d506c6408";
                            break;
                    }
                    break;
                case "3":   // Здания и сооружения
                    category = "cf21d4cb-5c77-4dab-b6ac-30bc96c1a374";
                    switch (distaxValue.toString()){
                        case "11":  // Промышленный кластер
                        case "4":   // Технопарк
                            type = "CLUSTER_DEVELOPMENT";
                            category = "288f3b1b-4116-4123-b74c-18548cc6611b";
                            break;
                        case "5":   // Бизнес-инкубатор
                            type = "BUSINESS_INCUBATORS";
                            category = "0fa25043-521d-4c83-9b7b-f80e14110dee";
                            break;
                        case "6":   // Индустриальный парк
                        case "7":   // Логистический парк
                        case "8":   // Агропромышленный парк
                            category = "3e87862c-8a25-4ad4-96c3-3d4e7946e5c2";
                            break;
                        case "9":   // Инновационный научно-технический центр
                            category = "d798b91b-a274-4ec2-a2c5-4e1d506c6408";
                            break;
                    }
                    break;
                case "4":   // Иное
                    category = "f704e93-7658-48a1-b1e3-9ae62763c758";
                    switch (distaxValue.toString()){
                        case "11":  // Промышленный кластер
                        case "4":   // Технопарк
                            type = "CLUSTER_DEVELOPMENT";
                            category = "288f3b1b-4116-4123-b74c-18548cc6611b";
                            break;
                        case "5":   // Бизнес-инкубатор
                            type = "BUSINESS_INCUBATORS";
                            category = "0fa25043-521d-4c83-9b7b-f80e14110dee";
                            break;
                        case "6":   // Индустриальный парк
                        case "7":   // Логистический парк
                        case "8":   // Агропромышленный парк
                            category = "3e87862c-8a25-4ad4-96c3-3d4e7946e5c2";
                            break;
                        case "9":   // Инновационный научно-технический центр
                            category = "d798b91b-a274-4ec2-a2c5-4e1d506c6408";
                            break;
                    }
                    break;
            }
        }
        item.type = type;
        item.category = category;
    }
}
