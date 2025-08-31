import { ITemplateConfig } from '../../../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/objectCardTemplate';
import { default as nn } from './nn/objectCardTemplate';

const template: ITemplateConfig<any | null> = {
    nn,
    defaultTemplate,
};

export { template };
