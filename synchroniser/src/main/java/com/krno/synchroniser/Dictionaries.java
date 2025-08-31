package com.krno.synchroniser;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;

import java.util.HashMap;

@Component
@ConfigurationProperties(prefix = "dictionaries")
public class Dictionaries {

    public HashMap<String, HashMap<String, Object>> map = new HashMap<>();

    public Dictionaries(){
        HashMap<String, Object> hazard_dictionary = new HashMap<>();
        map.put("hazard-dictionary", hazard_dictionary);
            hazard_dictionary.put("1", "I");
            hazard_dictionary.put("2", "II");
            hazard_dictionary.put("3", "III");
            hazard_dictionary.put("4", "IV");
            hazard_dictionary.put("5", "V");

        HashMap<String, Object> type_dictionary = new HashMap<>();
        map.put("type-dictionary", type_dictionary);
            type_dictionary.put("1", "Помещение");
            type_dictionary.put("2", "Земельный участок");
            type_dictionary.put("3", "Здания и сооружения");
            type_dictionary.put("4", "Иное");

        HashMap<String, Object> category_dictionary = new HashMap<>();
        map.put("category_dictionary", category_dictionary);
            category_dictionary.put("1", "Игорная зона");
            category_dictionary.put("2", "Промышленные зоны");
            category_dictionary.put("3", "Промплощадка");
            category_dictionary.put("4", "Технопарк");
            category_dictionary.put("5", "Бизнес-инкубатор");
            category_dictionary.put("6", "Индустриальный парк");
            category_dictionary.put("7", "Логистический парк");
            category_dictionary.put("8", "Агропромышленный парк");
            category_dictionary.put("9", "Инновационный научно-технический центр");
            category_dictionary.put("10", "Без льгот");
            category_dictionary.put("11", "Промышленный кластер");
            category_dictionary.put("12", "Туристско-рекреационный кластер");

        HashMap<String, Object> boolean_dictionary = new HashMap<>();
        map.put("boolean-dictionary", boolean_dictionary);
            boolean_dictionary.put("1", true);                  // Да
            boolean_dictionary.put("2", false);                 // Нет

        HashMap<String, Object> land_dictionary = new HashMap<>();
        map.put("land-dictionary", land_dictionary);
            land_dictionary.put("1", "GREENFIELD");
            land_dictionary.put("2", "BROWNFIELD");

        HashMap<String, Object> land_category = new HashMap<>();
        map.put("land-category-dictionary", land_category);
            land_category.put("1", "42ee169b-a8c4-48cc-922f-f6eee82be70c");
            land_category.put("2", "85b0f29b-7533-42c6-9a3e-46aeba5f39f8");
            land_category.put("3", "42ee169b-a8c4-48cc-922f-f6eee82be70c");
            land_category.put("4", "df91dc32-673b-4a7a-805e-6a3b42eadec8");
            land_category.put("5", "b4891e57-74fc-4462-a76f-a5ff992ba0bb");
            land_category.put("6", "52ba4048-87b8-432c-bbd9-bcd298015089");
            land_category.put("7", "52ba4048-87b8-432c-bbd9-bcd298015089");
            land_category.put("8", "52ba4048-87b8-432c-bbd9-bcd298015089");
            land_category.put("9", "52ba4048-87b8-432c-bbd9-bcd298015089");

        HashMap<String, Object> ownership_dictionary = new HashMap<>();
        map.put("ownership-dictionary", ownership_dictionary);
            ownership_dictionary.put("1", "021fdf6d-d9dd-4571-9b6e-6c712c8a7bed");  // Федеральная
            ownership_dictionary.put("2", "df39de6b-157b-4c18-bdc2-4e31a994145c");  // Региональная
            ownership_dictionary.put("3", "bacd0d44-f361-4279-a691-4d1c84367465");  // Муниципальная
            ownership_dictionary.put("4", "95c64830-ad38-4c3e-a76d-09e8c4f59116");  // Неразграниченная
            ownership_dictionary.put("5", "6340ef92-f517-46ab-84b2-5e8922a42616");  // Частная
            ownership_dictionary.put("6", "95c64830-ad38-4c3e-a76d-09e8c4f59116");  // Государственная до разграничения
            ownership_dictionary.put("7", "6340ef92-f517-46ab-84b2-5e8922a42616");  // Публично-правовое образование

        HashMap<String, Object> tenture_dictionary = new HashMap<>();
        map.put("tenture-dictionary", tenture_dictionary);
            tenture_dictionary.put("1", "acc91f71-3d1b-4794-911c-b053a60509fb");    // Аренда
            tenture_dictionary.put("2", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Продажа
            tenture_dictionary.put("3", "acc91f71-3d1b-4794-911c-b053a60509fb");    // Аренда через аукцион
            tenture_dictionary.put("4", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Продажа через аукцион
            tenture_dictionary.put("5", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Комплексное обустройство природных территорий
            tenture_dictionary.put("6", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Комплексное развитие территорий
            tenture_dictionary.put("7", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Концессия
            tenture_dictionary.put("8", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Право осуществления торговой деятельности
            tenture_dictionary.put("9", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");    // Право размещения некапитального объекта
            tenture_dictionary.put("10", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");   // Право размещения нестационарного объекта
            tenture_dictionary.put("11", "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4");   // Доля в реализуемом инвестпроекте

        /*HashMap<String, Object> category_dictionary = new HashMap<>();
        map.put("category-dictionary", category_dictionary);
            tenture_dictionary.put("1454525", "9bd4e483-6ca3-48df-8b88-cdaabdbb85f");      //Особая экономическая зона", "null
            tenture_dictionary.put("1454526","2cb77e4d-f9e5-412b-ad47-68dd18efaca5");       //Территория опережающего развития", "null
            tenture_dictionary.put("1454527","");       //Свободная экономическая зона", "null
            tenture_dictionary.put("1454528","");       //Специальный административный район", "null
            tenture_dictionary.put("1454530", "2cb77e4d-f9e5-412b-ad47-68dd18efaca5");      //Зона приоритетного экономического развития", "null
            tenture_dictionary.put("1454531", "");      //Арктическая зона РФ", "");
            tenture_dictionary.put("1454532", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Технопарк", "");
            tenture_dictionary.put("1454533", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Индустриальный парк", "");
            tenture_dictionary.put("1454534", "0fa25043-521d-4c83-9b7b-f80e14110dee");      //Бизнес-инкубатор", "");
            tenture_dictionary.put("1454535", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Инновационный научно-технологический центр", "");
            tenture_dictionary.put("1454536", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Промплощадка", "");
            tenture_dictionary.put("1454537", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Агропромышленный парк", "");
            tenture_dictionary.put("1454538", "288f3b1b-4116-4123-b74c-18548cc6611b");      //Логистический парк", "");
            tenture_dictionary.put("1454790", "");      //Арктическая зона РФ (Архангельская область)", "");
            tenture_dictionary.put("1454791", "");      //Арктическая зона РФ (Мурманская область)", "");
            tenture_dictionary.put("1454792", "");      //Арктическая зона РФ (Республика Карелия)", "");
            tenture_dictionary.put("1454793", "");      //Арктическая зона РФ (Республика Коми)", "");
            tenture_dictionary.put("1454794", "");      //Арктическая зона РФ (Ненецкий АО)", "");    /
            tenture_dictionary.put("1454795", "");      //Арктическая зона РФ (Ямало-Ненецкий АО)", "");
            tenture_dictionary.put("1454796", "");      //Арктическая зона РФ (Красноярский край)", "");
            tenture_dictionary.put("1454797", "");      //Арктическая зона РФ (Республика Саха (Якутия))", "");
            tenture_dictionary.put("1454798", "");      //Арктическая зона РФ (Чукотский АО)", "");
            tenture_dictionary.put("1476244", "");      //Особый преференциальный режим Курильских островов", "");*/
    }
}
