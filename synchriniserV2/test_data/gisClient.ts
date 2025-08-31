import axios from 'axios';
import { create } from 'xmlbuilder2';
import { XMLParser } from 'fast-xml-parser';
import dotenv from 'dotenv';
import { Logger } from '../src/logger/Logger';

dotenv.config();

const { SOAP_URL, SOAP_USERNAME, SOAP_PASSWORD, SOAP_USER_AGENT } = process.env;

interface CatalogAttribute {
  'ns2:tehName': string;
  'ns2:value'?: string | { '#text'?: string };
}

interface CatalogItem {
  'ns2:ehdCatalogAttr': CatalogAttribute | CatalogAttribute[];
}

interface CatalogItemsSet {
  'ns2:ehdCatalogItem': CatalogItem | CatalogItem[];
}

interface GetCatalogItemsResponse {
  'ns2:getCatalogItemsResponse': {
    'ns2:ehdCatalogItemsset': CatalogItemsSet;
  };
}

interface EnvelopeResponse {
  'S:Envelope': {
    'S:Body': GetCatalogItemsResponse;
  };
}

export class GisClient {
  private readonly url = SOAP_URL || '';

  private readonly username = SOAP_USERNAME || '';

  private readonly password = SOAP_PASSWORD || '';

  private readonly userAgent = SOAP_USER_AGENT || 'NodeSyncService/1.0';

  private logger = new Logger();

  private parser = new XMLParser({ ignoreAttributes: false });

  private async send(bodyXml: string): Promise<string> {
    const response = await axios.post(this.url, bodyXml, {
      headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        SOAPAction: '""',
        Username: this.username,
        Password: this.password,
        'User-Agent': this.userAgent,
      },
    });

    // return this.parser.parse(response.data);
    return response.data;
  }

  public async getData(objectId: string): Promise<Record<string, string>[]> {
    const xml = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getCatalogItems')
      .ele('idCatalog')
      .txt('9277')
      .up()
      .ele('start')
      .txt('1')
      .up()
      .ele('end')
      .txt('10')
      .up()
      .ele('getFullSpec')
      .txt('0')
      .up()
      .ele('hideDeleted')
      .txt('false')
      .up()
      .ele('filters')
      .dat(
        `<filters><filter id_attr="system_object_id" filt_type="4">${objectId}</filter></filters>`,
      )
      .up()
      .ele('fetchGeodata')
      .txt('false')
      .end({ prettyPrint: false });

    try {
      const { data } = await axios.post(this.url, xml, {
        headers: {
          'Content-Type': 'text/xml;charset=UTF-8',
          SOAPAction: '',
          Username: this.username,
          Password: this.password,
          'User-Agent': this.userAgent,
        },
      });

      const parsed = this.parser.parse(data) as EnvelopeResponse;
      const items =
        parsed['S:Envelope']?.['S:Body']?.['ns2:getCatalogItemsResponse']?.[
          'ns2:ehdCatalogItemsset'
        ];

      if (!items || Object.keys(items).length === 0) {
        return [];
      }

      const rawItems = Array.isArray(items['ns2:ehdCatalogItem'])
        ? items['ns2:ehdCatalogItem']
        : [items['ns2:ehdCatalogItem']];

      return rawItems.map((item) => {
        const attrs = Array.isArray(item['ns2:ehdCatalogAttr'])
          ? item['ns2:ehdCatalogAttr']
          : [item['ns2:ehdCatalogAttr']];

        return attrs.reduce((acc: Record<string, string>, attr) => {
          const key = attr['ns2:tehName'];
          const value =
            typeof attr['ns2:value'] === 'object'
              ? (attr['ns2:value']?.['#text'] ?? '')
              : (attr['ns2:value'] ?? '');
          acc[key] = value;
          return acc;
        }, {});
      });
    } catch (error) {
      this.logger.error('❌ getData failed:', error);
      return [];
    }
  }

  public async getCatalogList(): Promise<GetCatalogItemsResponse[]> {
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

    const result = await this.send(xml);
    return result;
    // return (
    //   result?.['S:Envelope']?.['S:Body']?.['ns2:getCatalogListResponse']?.[
    //     'ns2:ehdCatalogs'
    //   ] ?? []
    // );
  }

  // public async getCatalogSpec(catalogId: number) {
  //   const xml = create({ version: '1.0' })
  //     .ele('soap:Envelope', {
  //       'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
  //       'xmlns:ehd': 'http://ehd.mos.com/',
  //     })
  //     .ele('soap:Body')
  //     .ele('ehd:getCatalogSpec')
  //     .ele('idCatalog')
  //     .txt(catalogId.toString())
  //     .up()
  //     .ele('isAccumulated')
  //     .txt('false')
  //     .up()
  //     .ele('getResponsible')
  //     .txt('false')
  //     .end({ prettyPrint: false });
  //
  //   const result = await this.send(xml);
  //   return result;
  //   // return (
  //   //   result?.['S:Envelope']?.['S:Body']?.['ns2:getCatalogSpecResponse']?.[
  //   //     'ns2:ehdAttrSpec'
  //   //   ] ?? []
  //   // );
  // }

  public async getCatalogItems(
    catalogId: number,
    filtersXml?: string,
  ): Promise<string> {
    const root = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getCatalogItems')
      .ele('idCatalog')
      .txt(catalogId.toString())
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

    if (filtersXml) {
      root.ele('filters').dat(filtersXml).up();
    }

    root.ele('fetchGeodata').txt('false');

    // console.log('CT', response.config.headers['Content-Type']);
    // console.log('XML length', Buffer.byteLength(bodyXml, 'utf8'));

    const result = await this.send(root.end({ prettyPrint: false }));

    return result;
  }

  public async setDataIn(xmlPayload: string): Promise<any> {
    const envelope = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:setDataIn')
      .ele('xml')
      .dat(xmlPayload)
      .end({ prettyPrint: false });

    const result = await this.send(envelope);
    return (
      result?.['S:Envelope']?.['S:Body']?.['ns2:setDataInResponse']?.[
        'ns2:setDataResponse'
      ] ?? {}
    );
  }

  public async getAllDict(): Promise<null | Record<string, string>> {
    const xml = create({ version: '1.0' })
      .ele('soap:Envelope', {
        'xmlns:soap': 'http://schemas.xmlsoap.org/soap/envelope/',
        'xmlns:ehd': 'http://ehd.mos.com/',
      })
      .ele('soap:Body')
      .ele('ehd:getAllDict')
      .end({ prettyPrint: false });

    try {
      const { data } = await axios.post(this.url, xml, {
        headers: {
          'Content-Type': 'text/xml;charset=UTF-8',
          SOAPAction: '',
          Username: this.username,
          Password: this.password,
          'User-Agent': this.userAgent,
        },
      });

      this.logger.debug('📘 getAllDict response:', data);
      return this.parser.parse(data);
    } catch (error) {
      this.logger.error('❌ getAllDict failed:', error);
      return null;
    }
  }
}
