import { BASE_STATUS } from '../../Global/enums/baseStatus';
import { VERSIONS_WMS } from '../enums/versionWMS';
import { CRS_TYPE } from '../enums/crsType';

/**
 * Модель слоя на карте (с WMS сервера)
 */
export class MapLayer {
    constructor(params) {
        this.id = params.id;
        this.title = params.title;
        this.availableLanguages = params.availableLanguages;
        this.url = params.url;
        this.status = params.status ? BASE_STATUS[params.status] : BASE_STATUS.ACTIVE;
        this.layers = params.layers && params.layers.length ? params.layers : [];
        this.format = params.format;
        this.srs = params.srs && CRS_TYPE[params.srs] ? CRS_TYPE[params.srs] : null;
        this.srsCode = params.srs && CRS_TYPE[params.srs] ? CRS_TYPE[params.srs].code : null;
        this.version = params.version ? params.version : VERSIONS_WMS[0];
        this.type = params.type ? params.type : 'extent';
    }

    convertToDTO() {
        let dto = {};
        if (this.id) {
            dto.id = this.id;
            dto.status = this.status ? this.status.value : BASE_STATUS.ACTIVE.value;
        }
        dto.title = this.title;
        dto.availableLanguages = this.availableLanguages;
        dto.url = this.url;
        dto.format = this.format;
        dto.srs = this.srsCode ? this.srsCode : null;
        dto.version = this.version;
        dto.layers =
            this.layers && this.layers.length
                ? this.layers.filter((el) => !!el.on).map((item) => item.title)
                : [];
        dto.type = this.type;
        return dto;
    }
}
