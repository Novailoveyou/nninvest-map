import { ITemplateConfig } from '../../../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/popupMobileTemplate';
import { default as nn } from './nn/popupMobileTemplate';

const template: ITemplateConfig<any | null> = {
    nn,
    defaultTemplate,
};

export { template };
