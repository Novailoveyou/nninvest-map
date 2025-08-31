import { ITemplateConfig } from '../../../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/layerSelectTemplate';
import { default as nn } from './nn/layerSelectTemplate';

const template: ITemplateConfig<any | null> = {
    defaultTemplate,
    nn,
};

export { template };
