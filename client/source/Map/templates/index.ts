import { ITemplateConfig } from '../../Global/interfaces/ITemplateConfig';
import { default as defaultTemplate } from './default/mapPageTemplate';
import { default as defaultMarkerTemplate } from './default/markerTemplate';
import { default as nn } from './nn/mapPageTemplate';
import { default as nnMarkerTemplate } from './nn/markerTemplate';

const template: ITemplateConfig<any | null> = {
    nn,
    defaultTemplate,
};

const markerTemplate: ITemplateConfig<any | null, string> = {
    defaultTemplate: defaultMarkerTemplate,
    nn: nnMarkerTemplate,
};

export { template, markerTemplate };
