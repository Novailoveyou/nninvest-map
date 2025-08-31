import { ITemplateConfig } from '../../../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/languageSelectTemplate';
import { default as nn } from './nn/languageSelectTemplate';

const template: ITemplateConfig<any | null> = {
    defaultTemplate,
    nn,
};

export { template };
