import { ITemplateConfig } from '../../../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/viewModeTemplate';
import { default as nn } from './nn/viewModeTemplate';

const template: ITemplateConfig<any | null> = {
    defaultTemplate,
    nn,
};

export { template };
