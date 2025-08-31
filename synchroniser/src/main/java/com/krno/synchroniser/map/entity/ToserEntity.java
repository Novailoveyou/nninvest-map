package com.krno.synchroniser.map.entity;

import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.gis.annotations.GisIndex;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.util.Date;
import java.util.List;

@Document(collection = "objectentities")
public class ToserEntity extends ObjectEntity{

    @Field("type")
    public String type = "TASED";

    @Field("category")
    public String category = "2cb77e4d-f9e5-412b-ad47-68dd18efaca5";

    @Field("address")
    @GisIndex
    @GisField(name = "object_administrator_address_MAPS")
    public LanguageItem<String> address;

    @Field("title")
    @GisIndex
    @GisField(name = "name_common_MAPS")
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

    @Field("dopInfo")
    public LanguageItem<String> info;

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
    public Integer area = 23200;

    @Field("cadastralNumber")
    public LanguageItem<String>  cadastralNumber;

    @Field("typeArea")
    public String typeArea = "BROWNFIELD";

    @Field("distanceToNN")
    public String distance;

    @Field("expandability")
    public Boolean expandability;

    @Field("accessRoads")
    public Boolean accessRoads;

    @Field("separateEntry")
    public Boolean separateEntry;

    @Field("heatSupply")
    public LanguageItem<String> heatSupply;

    @Field("gasSupply")
    public LanguageItem<String> gasSupply;

    @Field("powerSupply")
    public LanguageItem<String> powerSupply;

    @Field("waterDisposal")
    public LanguageItem<String> waterDisposal;

    @Field("waterSupply")
    public LanguageItem<String> waterSupply;

    @Field("privileges")
    public LanguageItem<String> privileges;

    @Field("residentsCount")
    @GisField(name = "residents_num_MAPS")
    public LanguageItem<String> residentsCount;

    @Field("freeAreas") //???
    public LanguageItem<String> freeAreas;

    @Field("landTenure")
    public String landTenure = "19f41dae-e6f6-4ac0-b95d-4a23e705f2f4";

    @Field("landCategory")
    public String landCategory = "42ee169b-a8c4-48cc-922f-f6eee82be70c";

    @Field("typeOfOwnership")
    public String typeOfOwnership;

    @Field("link")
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
    public LanguageItem<String> site;

    @Field("features")
    @GisExclude
    @GisField(name = "minimum_investment_str_MAP", title = "Минимальная сумма инвестиций")
    @GisField(name = "nearest_city_MAPS", title = "Ближайший город")
    @GisField(name = "activity_restrictions_MAPS", title = "Недопустимые виды деятельности")
    @GisField(name = "total_area_MAPS", title = "Общая площадь")
    @GisField(name = "object_administrator_name_MAPS", title = "Администратор")
    @GisField(name = "Contact_information_administrator_MAPS", title = "Контактная информация", format = "html")
    @GisField(name = "object_administrator_address_MAPS", title = "Адрес курирующей организации")
    @GisField(name = "how_become_resident_MAPS", title = "Условия размещения")
    @GisField(name = "working_hours_MAPS", title = "Время работы")
    public List<Parameter> features;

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

    public List<String> getCategory(){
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

