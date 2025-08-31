import { XMLParser } from 'fast-xml-parser';

class Parser {
  private parser: XMLParser;

  constructor() {
    this.parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '@_',
    });
  }

  public parseXML(XML: string) {
    return this.parser.parse(XML);
  }
}

export { Parser };
