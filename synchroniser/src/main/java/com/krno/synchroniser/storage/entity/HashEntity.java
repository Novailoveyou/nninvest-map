package com.krno.synchroniser.storage.entity;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "object_hash")
//@AllArgsConstructor
public class HashEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    public String id;

    public String mapId;

    @Column(name = "hash")
    public Integer hash;

    @Column(name = "gis_hash")
    public Integer gisHash;

    @Column(name = "gis_id")
    public Integer gisId;

    public HashEntity(String mapId, Integer hash, Integer gisId, Integer gisHash){
        this.mapId = mapId;
        this.hash = hash;
        this.gisId = gisId;
        this.gisHash = gisHash;
    }

    public HashEntity(){
    }
}
