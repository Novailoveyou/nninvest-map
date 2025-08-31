package com.krno.synchroniser.map.entity;

import com.krno.synchroniser.gis.annotations.GisDefault;
import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.gis.annotations.GisIndex;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.util.Date;
import java.util.List;

@Document(collection = "objectentities")
public class InvestEntity extends ObjectEntity {


    @Field("type")
    public String type; //format_site_MAPS(405) + support_infrastructure_object_MAPS(467)

    @Field("category")
    public String category;

    @Field("address")
    @GisIndex
    @GisField(name = "object_administrator_address_MAPS")
    @GisField(name = "adress_object_MAPS")
    public LanguageItem<String> address;

    @Field("title")
    @GisIndex
    @GisField(name = "name_common_MAPS")
    @GisField(name = "site_name_MAPS")
    public LanguageItem<String> title;

    @Field("owner")
    @GisField(name = "Name_owner_MAPS")
    public LanguageItem<String> owner;

    @Field("contact")
    @GisField(name = "contact_person_MAPS")
    public LanguageItem<String> contact;

    @Field("phone")
    @GisField(name = "contact_phone_num_MAPS")
    public LanguageItem<String> phone;

    @Field("photos")
    public List<String> photos;

    @Field("photoComments")
    public List<Comment> comments;

    @Field("coords")
    @GisIndex
    @GisField(name = "geodata")
    public List<List<Position>> positions;

    @Field("createDate")
    public Date createDate;

    @Field("remoteId")
    @GisField(name = "global_id")
    public String remoteId;

    @Field("visualType")
    public String visualType;

    @Field("area")
    @GisField(name = "total_area_MAPS")
    @GisField(name = "land_area_MAPS")
    @GisField(name = "area_property_complex_MAPS")
    public Double area;

    @Field("cadastralNumber")
    @GisField(name = "cadastral_land_number_MAPS")
    @GisField(name = "cadastral_property_complex_num_MAPS")
    public LanguageItem<String> cadastralNumber;

    @Field("typeArea")
    @GisDefault("BROWNFIELD")
    @GisField(name = "type_site_MAPS", dictionary = "land-dictionary")
    public String typeArea;

    @Field("distanceToNN")
    public String distance;

    @Field("expandability")
    public Boolean expandability;

    @Field("accessRoads")
    @GisField(name = "access_roads_availability_MAPS", dictionary = "boolean-dictionary")
    //@GisField(name = "railway_availability_MAPS", dictionary = "boolean-dictionary")
    public Boolean accessRoads;

    @Field("separateEntry")
    public Boolean separateEntry;

    @Field("heatSupply")
    @GisField(name = "heat_supply_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> heatSupply;

    @Field("gasSupply")
    @GisField(name = "gas_supply_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> gasSupply;

    @Field("powerSupply")
    @GisField(name = "power_supply_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> powerSupply;

    @Field("waterDisposal")
    @GisField(name = "water_disposal_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> waterDisposal;

    @Field("waterSupply")
    @GisField(name = "water_supply_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> waterSupply;

    @Field("residentsCount")
    @GisField(name = "residents_num_MAPS")
    public LanguageItem<String> residentsCount;

    @Field("freeAreas")
    @GisField(name = "land_area_MAPS")
    public LanguageItem<String> freeAreas;

    @Field("landTenure")
    //@GisDefault("19f41dae-e6f6-4ac0-b95d-4a23e705f2f4")
    //@GisField(name = "land_category_MAPS", dictionary = "land-category-dictionary")
    public String landTenure;

    @Field("landCategory")
    @GisDefault("42ee169b-a8c4-48cc-922f-f6eee82be70c")
    @GisField(name = "land_category_MAPS", dictionary = "land-category-dictionary")
    public String landCategory;

    @Field("typeOfOwnership")
    @GisField(name = "form_ownership_MAPS", dictionary = "ownership-dictionary")
    public String typeOfOwnership;

    @Field("link")
    @GisField(name = "website_MAPS")
    public LanguageItem<String> link;

    @Field("weight")
    public Integer weight = 3;

    @Field("distanceFromRoad")
    public String distanceFromRoad;

    @Field("color")
    public String color = "#808900";

    @Field("provisionTerms")
    public LanguageItem<String> provisionTerms;

    @Field("transportInfrastructureAvailability")
    @GisField(name = "access_roads_availability_MAPS", dictionary = "boolean-dictionary")
    public LanguageItem<String> transportInfrastructureAvailability;

    @Field("manufacturedProducts")
    public LanguageItem<String> manufacturedProducts;

    @Field("realEstateOnSite")
    public LanguageItem<String> realEstateOnSite;

    @Field("specialPurpose")
    public LanguageItem<String> specialPurpose;

    @Field("specialization")
    public LanguageItem<String> specialization;

    @Field("workplacesCount")
    public LanguageItem<String> workplacesCount;

    @Field("communicationAndInternet")
    public LanguageItem<String> communicationA;

    @Field("taxesField")
    public LanguageItem<String> taxesField;

    @Field("documents")
    public List<String> documents;

    @Field("industries")
    public List<String> industries;

    @Field("site")
    @GisIndex
    @GisField(name = "website_MAPS")
    @GisField(name = "website_contact_person_MAPS")
    public LanguageItem<String> site;

    @Field("features")
    @GisExclude
    @GisField(name = "cost_per_sq_m_MAPS", title = "Стоимость квадратного метра")
    @GisField(name = "cost_object_MAPS", title = "Стоимость объекта")
    @GisField(name = "building_specifications_MAPS", title = "Минимальная сумма инвестиций")
    @GisField(name = "minimum_investment_str_MAP", title = "Минимальная сумма инвестиций")
    @GisField(name = "nearest_city_MAPS", title = "Ближайший город")
    @GisField(name = "activity_restrictions_MAPS", title = "Недопустимые виды деятельности")
    @GisField(name = "total_area_MAPS", title = "Общая площадь")
    @GisField(name = "object_administrator_name_MAPS", title = "Администратор")
    @GisField(name = "Contact_information_administrator_MAPS", title = "Контактеая информация", format = "html")
    @GisField(name = "object_administrator_address_MAPS", title = "Адрес курирующей организации")
    @GisField(name = "how_become_resident_MAPS", title = "Условия размещения")
    @GisField(name = "working_hours_MAPS", title = "Время работы")
    @GisField(name = "hazard_class_object_MAPS", title = "Класс опасности", dictionary = "hazard-dictionary")
    @GisField(name = "INN_MAPS", title = "ИНН")
    public List<Parameter> features;

    @Field("dopInfo")
    @GisExclude
    @GisField(name = "cost_per_sq_m_MAPS", title = "Стоимость квадратного метра")
    @GisField(name = "cost_object_MAPS", title = "Стоимость объекта")
    @GisField(name = "building_specifications_MAPS", title = "Минимальная сумма инвестиций")
    @GisField(name = "minimum_investment_str_MAP", title = "Минимальная сумма инвестиций")
    @GisField(name = "nearest_city_MAPS", title = "Ближайший город")
    @GisField(name = "activity_restrictions_MAPS", title = "Недопустимые виды деятельности")
    @GisField(name = "total_area_MAPS", title = "Общая площадь")
    @GisField(name = "object_administrator_name_MAPS", title = "Администратор")
    @GisField(name = "Contact_information_administrator_MAPS", title = "Контактеая информация", format = "html")
    @GisField(name = "object_administrator_address_MAPS", title = "Адрес курирующей организации")
    @GisField(name = "how_become_resident_MAPS", title = "Условия размещения")
    @GisField(name = "working_hours_MAPS", title = "Время работы")
    @GisField(name = "hazard_class_object_MAPS", title = "Класс опасности", dictionary = "hazard-dictionary")
    @GisField(name = "INN_MAPS", title = "ИНН")
    @GisField(name = "characteristics_capital_buildings_MAPS", title = "Объекты недвижимости")
    public List<Parameter> dopInfo;

    @Field("taxes")
    @GisExclude
    @GisField(name = "income_tax_MAPS", title = "Налог на прибвль")
    @GisField(name = "land_tax_MAPS", title = "Налог на землю")
    @GisField(name = "insurance_premiums_MAPS", title = "Страховые взносы")
    @GisField(name = "property_tax_MAPS", title = "Налог на имущество")
    @GisField(name = "transport_tax_MAPS", title = "Транспортный налог")
    @GisField(name = "free_customs_zone_regime_MAPS", title = "Наличие дополнтельных условий")
    @GisField(name = "other_benefits_MAPS", title = "Прочие льготы")
    public List<Parameter> taxes;

    @Field("privileges")
    @GisExclude
    @GisField(name = "income_tax_MAPS", title = "Налог на прибвль")
    @GisField(name = "land_tax_MAPS", title = "Налог на землю")
    @GisField(name = "insurance_premiums_MAPS", title = "Страховые взносы")
    @GisField(name = "property_tax_MAPS", title = "Налог на имущество")
    @GisField(name = "transport_tax_MAPS", title = "Транспортный налог")
    @GisField(name = "free_customs_zone_regime_MAPS", title = "Наличие дополнтельных условий")
    @GisField(name = "other_benefits_MAPS", title = "Прочие льготы")
    public List<Parameter> privileges;

    public List<String> getCategory() {
        return List.of("2cb77e4d-f9e5-412b-ad47-68dd18efaca5",
                "b4bb72e2-df0f-4a43-88ca-70d739683b7e",
                "c9f550da-7974-4432-b990-41532c78aeba",
                "9bd4e483-6ca3-48df-8b88-cdaabdbb85f0");
    }

    @Override
    public String toString(){
        return title.ru;
    }
}
