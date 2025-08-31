import * as React from 'react';
import { template } from './templates';
import { globalConfig } from '../../../config/globalConfig';

export default class IndexHtmlConfig extends React.Component {
    /**
     * Получаем значение по шаблону
     * @param {*} config
     */
    getValueByTemplateFolder(config) {
        let t = config[globalConfig.templateFolder];
        return t ? t : config.default;
    }

    render() {
        let t = template[globalConfig.templateFolder];
        return t ? t(this) : template.defaultTemplate(this);
    }
}
