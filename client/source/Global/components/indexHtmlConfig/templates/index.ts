import { ITemplateConfig } from '../../../interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/indexHtmlConfigTemplate';

const template: ITemplateConfig<any | null> = {
    defaultTemplate,
};

export { template };
