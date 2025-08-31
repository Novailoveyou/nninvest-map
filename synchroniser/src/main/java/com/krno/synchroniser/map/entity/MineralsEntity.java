package com.krno.synchroniser.map.entity;

import com.krno.synchroniser.gis.annotations.GisExclude;
import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.gis.annotations.GisIndex;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;


@Document(collection = "objectentities")
public class MineralsEntity extends ObjectEntity{

    @Field("type")
    public String type = "MINERAL";

    @Field("category")
    public String category = "03c68874-d477-4b7b-a1c2-7a410e4b6cb1";

    @Field("address")
    @GisIndex
    @GisField(name = "adress_object_MAPS")
    public LanguageItem<String> address = new LanguageItem<>();

    @Field("title")
    @GisIndex
    @GisField(name = "deposit_name_MAPS")
    public LanguageItem<String> title = new LanguageItem<>();

    @Field("photos")
    public List<String> photos = new ArrayList<>();

    @Field("photoComments")
    public List<Comment> comments = new ArrayList<>();

    @Field("coords")
    @GisIndex
    @GisField(name = "geodata")
    public List<List<Position>> positions = new ArrayList<>();

    @Field("createDate")
    public Date createDate;

    @Field("taxes")
    public List<String> taxes = new ArrayList<>();

    @GisExclude
    @Field("features")
    @GisField(name = "name_supervising_organization_MAPS", title = "Курирующая организация")
    @GisField(name = "contact_inf_supervising_organization_MAPS", title = "Контактная информация")
    @GisField(name = "website_supervising_organization_MAPS", title = "Сайт курирующей организации")
    public List<Parameter> features = new ArrayList<>();

    @Field("remoteId")
    @GisField(name = "global_id")
    public String remoteId;

    @Field("visualType")
    @GisField(name = "")
    public String visualType = "POINT";

    @Field("accessRoads")
    public Boolean accessRoads = false;

    @Field("separateEntry")
    public Boolean separateEntry = false;

    @Field("expandability")
    public Boolean expandability = false;

    @Field("landTenure")
    public String landTenure;

    @Field("landCategory")
    public String landCategory;

    @Field("weight")
    public String weight;

    @Field("color")
    public String color;

    @Override
    public List<String> getCategory() {
        return List.of(this.category);
    }

    @Override
    public String toString(){
        return title.ru;
    }
}

