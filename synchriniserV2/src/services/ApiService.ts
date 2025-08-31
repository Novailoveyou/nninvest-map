import dotenv from 'dotenv';
import axios from 'axios';
import { SOAPError } from '../error/SOAPError';

dotenv.config();

const { SOAP_USERNAME, SOAP_PASSWORD, SOAP_USER_AGENT, SOAP_URL } = process.env;
class ApiService {
  private readonly userName: string;
  private readonly pass: string;
  private readonly userAgent: string;
  private readonly url: string;

  constructor() {
    if (!SOAP_USERNAME || !SOAP_PASSWORD || !SOAP_USER_AGENT || !SOAP_URL) {
      throw new SOAPError('Не удалось креды для авторизации SOAP из env');
    }
    this.userName = SOAP_USERNAME;
    this.pass = SOAP_PASSWORD;
    this.userAgent = SOAP_USER_AGENT;
    this.url = SOAP_URL;
  }

  public async send(bodyXML: string): Promise<string> {
    if (!bodyXML) {
      throw new SOAPError('bodyXml не инициализирована');
    }

    const response = await axios.post(this.url, bodyXML, {
      headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        SOAPAction: '',
        Username: this.userName,
        Password: this.pass,
        'User-Agent': this.userAgent,
      },
    });

    return response.data;
  }
}

export { ApiService };
