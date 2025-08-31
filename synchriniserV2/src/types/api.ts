interface ISOAPHeaders {
  headers: IHeaders;
}

interface IHeaders {
  ContentType: string;
  SOAPAction: string;
  Username: string;
  Password: string;
  UserAgent: string;
}

export { ISOAPHeaders };
