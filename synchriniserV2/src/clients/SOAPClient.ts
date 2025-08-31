import dotenv from 'dotenv';
import { create } from 'xmlbuilder2';

import { ApiService } from '@services/ApiService';
import { Logger } from '@logger/Logger';
import { SOAPError } from '../error/SOAPError';

dotenv.config();

class SOAPClient {
  private logger: Logger;
  private api: ApiService;

  constructor() {
    this.logger = new Logger();
    this.api = new ApiService();
  }

  public async getCatalogList(): Promise<string> {
    const xml = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getCatalogList')
      .ele('isAccumulated')
      .txt('false')
      .end({ prettyPrint: false });

    const catalogsXML: string = await this.api.send(xml);
    if (!catalogsXML) {
      throw new SOAPError('Не удалось получить ehd CatalogList');
    }
    return catalogsXML;
  }

  public async getCatalogSpec(catalogId: number) {
    const xml = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getCatalogSpec')
      .ele('idCatalog')
      .txt(catalogId.toString())
      .up()
      .ele('isAccumulated')
      .txt('false')
      .up()
      .ele('getResponsible')
      .txt('false')
      .end({ prettyPrint: false });

    const catalogsSpecXML: string = await this.api.send(xml);

    if (!catalogsSpecXML) {
      throw new SOAPError('Не удалось получить ehd catalogsSpecXML');
    }

    return catalogsSpecXML;
  }

  public async getCatalogsItems(catalogID: number, filters?: string) {
    const xml = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getCatalogItems')
      .ele('idCatalog')
      .txt(catalogID.toString())
      .up()
      .ele('start')
      .txt('1')
      .up()
      .ele('end')
      .txt('100')
      .up()
      .ele('getFullSpec')
      .txt('0')
      .up()
      .ele('hideDeleted')
      .txt('false')
      .up();

    if (filters) {
      xml.ele('filters').dat(filters).up();
    }

    xml.ele('fetchGeodata').txt('false');

    const items = await this.api.send(xml.end({ prettyPrint: false }));

    if (!items) {
      throw new SOAPError('Не удалось получить ehd CatalogItems');
    }

    return items;
  }
}

export { SOAPClient };
