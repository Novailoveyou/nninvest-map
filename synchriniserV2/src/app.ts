import dotenv from 'dotenv';
import { saveToJsonFile, currentDate } from '@utils/utils';
import {
  ICatalogEnvelopeXML,
  ICatalogJSONItem,
  ICatalogsItemsXML,
  ICatalogSpecXML,
  IEhdCommonAttributeJSON,
  IEhdCommonAttributeXML,
  TXMLNil,
} from '@types';
import { Logger } from '@logger/Logger';
import { GisToMap } from '@clients/GisToMap';
import mongoose from 'mongoose';
import * as console from 'node:console';
import { CatalogsModel } from '@models/catalogs.model';
import { Parser } from './parser/Parser';
import { CATALOGS } from './dictionaries';

dotenv.config();

const { TIMEOUT, MAP_TO_GIS, GIS_TO_MAP, MONGO_HOST } = process.env;

class Synchronize {
  private readonly timeout: string;
  private readonly mapToGis: boolean;
  private readonly gisToMap: boolean;

  private logger: Logger;
  private GisToMapClient: GisToMap;
  private parser: Parser;

  constructor() {
    this.timeout = TIMEOUT || '01:00:00';
    this.mapToGis = MAP_TO_GIS === 'true';
    this.gisToMap = GIS_TO_MAP === 'true';
    this.logger = new Logger();
    this.GisToMapClient = new GisToMap();
    this.parser = new Parser();
  }

  public async start(): Promise<void> {
    // this.logger.debug(`Sync period is ${this.timeout} (${period}ms)`);

    // Запускаем первую синхронизацию сразу
    await this.sync();

    // Устанавливаем периодическую синхронизацию
    // setInterval(async () => {
    //   await this.sync();
    // }, period);
  }

  private async sync(): Promise<void> {
    try {
      this.logger.message(
        '--------------- START GIS SYNC ITERATION ---------------',
      );

      await this.getCatalogs();
      await this.getCatalogsSpec();
      await this.getCatalogsItems();

      //   if (this.mapToGis) {
      //     await this.mapSyncService.sync();
      //   }
      //   if (this.gisToMap) {
      //     await this.gisSyncService.sync();
      //   }
      // } catch (error) {
      //   this.logger.error('Sync error:', error);
      // }
      this.logger.message(
        '--------------- END GIS SYNC ITERATION ---------------',
      );
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      // this.logger.error(err);
    }
  }

  private isXsiNil(value: any): value is { '@_xsi:nil': string } {
    return (
      typeof value === 'object' &&
      value !== null &&
      typeof value['@_xsi:nil'] === 'string'
    );
  }

  private isNullParams(
    params: TXMLNil | string | number | boolean,
  ): string | null {
    return this.isXsiNil(params) ? null : String(params);
  }

  private async getCatalogItems(catalogID: number) {
    this.logger.message(`start__getCatalogsItems__${catalogID}`);
    const xml = await this.GisToMapClient.getCatalogsItems(catalogID, '');

    const JSONData: ICatalogsItemsXML = this.parser.parseXML(xml);

    const data =
      JSONData['S:Envelope']['S:Body']['ns2:getCatalogItemsResponse'][
        'ns2:ehdCatalogItemsset'
      ]['ns2:ehdCatalogItem'];

    if (!data.length) return;

    const result = data.map((el) => {
      const item: Record<string, string | number> = {};
      el['ns2:ehdCatalogAttr'].forEach((e) => {
        item[e['ns2:tehName']] = e['ns2:value']['#text'];
      });

      return item;
    });

    await saveToJsonFile(`catalogs_${catalogID}_items_${currentDate()}.json`, {
      catalogsItems: result,
    });

    this.logger.message(`end__getCatalogsItems__${catalogID}`);
  }
  private async getCatalogs() {
    this.logger.message('start__getCatalogs__');
    const resXML = await this.GisToMapClient.getCatalogList();
    const res = this.parser.parseXML(resXML) as ICatalogEnvelopeXML;
    const result =
      res['S:Envelope']['S:Body']['ns2:getCatalogListResponse'][
        'ns2:ehdCatalogs'
      ]['ns2:ehdCatalog'];

    const resultJSON: ICatalogJSONItem[] = result.map((item) => ({
      id: item['ns2:id'],
      fullName: item['ns2:fullName'],
      technicalName: item['ns2:technicalName'],
      shortName: item['ns2:shortName'],
      accountingObject: item['ns2:accountingObject']
        ? this.isNullParams(item['ns2:accountingObject'])
        : null,
      keywords: item['ns2:keywords']
        ? this.isNullParams(item['ns2:keywords'])
        : null,
      vid: item['ns2:vid'],
      type: item['ns2:type'],
      period: item['ns2:period'],
      hasGeo: item['ns2:hasGeo'],
      categories: item['ns2:categories'],
      oiv: item['ns2:oiv'],
    }));

    await Promise.all(
      resultJSON.map((el) =>
        CatalogsModel.updateOne(
          { catalogId: el.id },
          {
            $set: {
              name: el.fullName,
              techName: el.technicalName,
            },
          },
          { upsert: true },
        ),
      ),
    );

    // if (resultJSON.length) {
    //   await saveToJsonFile(`catalogs_${currentDate()}.json`, {
    //     catalogs: resultJSON,
    //   });
    // }

    this.logger.message('end__getCatalogs__');
  }

  private async getCatalogSpec(id: number) {
    this.logger.message(`start__getCatalogsSpec__ id: ${id}`);

    const resXML = await this.GisToMapClient.getCatalogSpec(id);

    const convertedXML: ICatalogSpecXML = this.parser.parseXML(resXML);

    const attributesArr: IEhdCommonAttributeXML[] =
      convertedXML['S:Envelope']['S:Body']['ns2:getCatalogSpecResponse'][
        'ns2:ehdAttrSpec'
      ]['ns2:ehdCommonAttribute'];

    const attributes: IEhdCommonAttributeJSON[] = attributesArr.map((el) => {
      return {
        id: el['ns2:id'],
        typeId: el['ns2:typeId'],
        name: el['ns2:name'],
        type: el['ns2:typeId'],
        isPrimaryKey: el['ns2:isPrimaryKey'] ?? false,
        isReq: el['ns2:isReq'] ?? false,
        fieldMask: el['ns2:fieldMask'],
        tehName: el['ns2:tehName'],
        maxLength: el['ns2:maxLength'],
        maxLengthDecimal: el['ns2:maxLengthDecimal'],
        dictId: el['ns2:dictId'],
        refCatalog: el['ns2:refCatalog'],
        isDeleted: el['ns2:isDeleted'],
        isDeletedTmp: el['ns2:isDeletedTmp'],
        isMulti: el['ns2:isMulti'],
        act: el['ns2:act'],
      };
    });

    const catalogsAttribute: Record<string, string | number> = {};

    attributes.forEach((el) => {
      if (el.tehName && el.name) {
        catalogsAttribute[el.tehName] = el.name;
      }
    });

    await CatalogsModel.updateOne(
      { catalogId: id },
      {
        $set: Object.fromEntries(
          Object.entries(catalogsAttribute).map(([key, val]) => [
            `fields.${key}`,
            val,
          ]),
        ),
      },
      { upsert: true },
    );

    this.logger.message(`end__getCatalogsSpec__ id: ${id}`);
  }

  private async getCatalogsSpec() {
    const promises = Object.keys(CATALOGS).map(async (key) => {
      await this.getCatalogSpec(Number(key));
    });
    await Promise.all(promises);
  }

  private async getCatalogsItems() {
    const promises = Object.keys(CATALOGS).map(async (key) => {
      await this.getCatalogItems(Number(key));
    });

    await Promise.all(promises);
  }
}

// // Запуск приложения
const synchronised = new Synchronize();
const startService = async () => {
  try {
    if (!MONGO_HOST) {
      throw new Error(
        'Error connecting to MongoDB: MONGO_HOST environment variable is not defined.',
      );
    }
    await mongoose.connect(MONGO_HOST);
    console.info('Connected to MongoDB successfully.');
    await synchronised.start();
  } catch (err) {
    console.error('Failed to start service:', err);
    process.exit(1); // Завершаем процесс с ошибкой
  }
};

// FIXME получше написать
startService();
