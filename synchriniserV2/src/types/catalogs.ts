import { Document } from 'mongoose';

interface ICatalogEnvelopeXML {
  'S:Envelope': {
    'S:Body': {
      'ns2:getCatalogListResponse': {
        'ns2:ehdCatalogs': ICatalogXML;
      };
    };
  };
}

interface ICatalogXML {
  'ns2:ehdCatalog': ICatalogXMLItem[];
}

type TXMLNil = string | { '@_xsi:nil': string };

interface ICatalogXMLItem {
  'ns2:id': string;
  'ns2:fullName': string;
  'ns2:technicalName': string;
  'ns2:shortName': string;
  'ns2:accountingObject'?: TXMLNil;
  'ns2:keywords'?: TXMLNil;
  'ns2:vid': string;
  'ns2:type': string;
  'ns2:period': string;
  'ns2:hasGeo': string | boolean;
  'ns2:categories': string;
  'ns2:oiv': string;
}

interface ICatalogJSONItem {
  id: string;
  fullName: string;
  technicalName: string;
  shortName: string;
  accountingObject?: string | null;
  keywords?: string | null;
  vid: string;
  type: string;
  period: string;
  hasGeo: string | boolean;
  categories: string;
  oiv: string;
}
interface ICatalogSpecXML {
  'S:Envelope': {
    'S:Body': {
      'ns2:getCatalogSpecResponse': {
        'ns2:ehdAttrSpec': {
          'ns2:count': string; // или number, если ты парсишь
          'ns2:ehdCommonAttribute': IEhdCommonAttributeXML[];
        };
      };
    };
  };
}

interface IEhdCommonAttributeXML {
  'ns2:id': string;
  'ns2:typeId': string;
  'ns2:name': string;
  'ns2:type': string;
  'ns2:isPrimaryKey': string | boolean;
  'ns2:isEdit': string | boolean | TXMLNil;
  'ns2:isReq': string | boolean | TXMLNil;
  'ns2:fieldMask': TXMLNil | string;
  'ns2:tehName': string;
  'ns2:maxLength': string | number;
  'ns2:maxLengthDecimal': TXMLNil | string | number;
  'ns2:dictId': TXMLNil | string;
  'ns2:refCatalog': TXMLNil | string;
  'ns2:isDeleted': TXMLNil | string | boolean;
  'ns2:isDeletedTmp': TXMLNil | string | boolean;
  'ns2:isMulti': string | boolean;
  'ns2:act': TXMLNil | string;
}

// FIXME нужно написать типизацию без any
interface IEhdCommonAttributeJSON {
  id: string;
  typeId: string;
  name: string;
  type: string;
  isPrimaryKey: string | boolean;
  isEdit?: string | boolean;
  isReq?: any;
  fieldMask?: any;
  tehName: string;
  maxLength: string | number;
  maxLengthDecimal?: any;
  dictId?: any;
  refCatalog?: any;
  isDeleted?: any;
  isDeletedTmp?: any;
  isMulti?: string | boolean;
  act?: any;
}

interface ICatalogsAttribute {
  id: number;
  [key: string]: any;
}

interface ICatalogsAttributeDocument extends Document {
  _id: string;
  catalogId: number;
  name: string;
  techName: string;
  fields: Map<string, string | number>;
}

interface ICatalogsItemsXML {
  catalogs: any;
  'S:Envelope': {
    'S:Body': {
      'ns2:getCatalogItemsResponse': {
        'ns2:ehdCatalogItemsset': {
          'ns2:ehdCatalogItem': ICatalogItemXML[];
        };
      };
    };
  };
}

interface ICatalogItemXML {
  'ns2:ehdCatalogAttr': ICatalogItemAttrXML[];
}

interface ICatalogItemAttrXML {
  'ns2:id': number;
  'ns2:isDeleted': number;
  'ns2:isDeletedTmp': number;
  'ns2:tehName': string;
  'ns2:type': string;
  'ns2:dictValue': {
    '@_xmlns:xsi': string;
    '@_xsi:nil': 'true' | 'false';
  };
  'ns2:value': {
    '#text': number | string;
    '@_xmlns:xs': string;
    '@_xmlns:xsi': string;
    '@_xsi:type': string;
  };
  'ns2:groupValue': {
    '@_xmlns:xsi': string;
    '@_xsi:nil': 'true' | 'false';
  };
  'ns2:act': {
    '@_xmlns:xsi': string;
    '@_xsi:nil': 'true' | 'false';
  };
}

export {
  ICatalogXML,
  ICatalogXMLItem,
  ICatalogEnvelopeXML,
  ICatalogJSONItem,
  TXMLNil,
  ICatalogSpecXML,
  IEhdCommonAttributeXML,
  IEhdCommonAttributeJSON,
  ICatalogsAttribute,
  ICatalogsAttributeDocument,
  ICatalogsItemsXML,
  ICatalogItemAttrXML,
};
