import { UtilService } from 'source/Global/services/utilService';
import BaseTSComponent from '../../../Global/baseTSComponent';
import { LanguageService } from '../../../Global/services/languageService';
import { globalConfig } from '../../../config/globalConfig';
import { template } from './templates';
import { layerGroupOrderConfig } from '../filterPanelNN/layerGroupOrderConfig';

export interface ILayerSelectProps {
    isShow: boolean;
    isCoverageList: boolean;
    availableWMSLayers: any[];
    onLayerSelect: (layer: any) => void;
}

export interface ILayerSelect {
    menuRef: HTMLElement | null;
    props: ILayerSelectProps;
    state: ILayerSelectState;
    layers: any[];
    toggleIsShow: () => void;
    hide: () => void;
}

export interface ILayerSelectState {
    isShow: boolean;
}

class LayerSelect extends BaseTSComponent<ILayerSelectProps, {}> implements ILayerSelect {
    state = {
        isShow: false,
    };

    menuRef: HTMLElement | null = null;

    toggleIsShow() {
        this.setState({ isShow: !this.state.isShow }, () => {
            if (this.state.isShow && this.menuRef) {
                UtilService.handlerOutsideClick(
                    [this.menuRef],
                    () => this.setState({ isShow: false }),
                    false,
                );
            }
        });
    }

    hide() {
        this.setState({ isShow: false });
    }

    get layers(): any[] {
        let layers =
            !!this.props.availableWMSLayers && !!this.props.availableWMSLayers.length
                ? this.props.availableWMSLayers
                : [];

        if (this.props.isCoverageList) {
            return Object.entries(
                layers.reduce((acc, layer) => {
                    let name =
                        LanguageService.getItemBySelectLanguage(layer.item.title).trim() ||
                        'Остальные';
                    if (name) {
                        name = name.slice(0, name.indexOf(' '));
                        if (acc[name]) {
                            acc[name].push(layer);
                        } else {
                            acc[name] = [layer];
                        }
                    }
                    return acc;
                },            {}),
            );
        } else {
            return Object.entries(
                layers.reduce((acc, layer) => {
                    let name = LanguageService.getItemBySelectLanguage(layer.group) || 'blank';
                    if (name) {
                        if (acc[name]) {
                            acc[name].push(layer);
                        } else {
                            acc[name] = [layer];
                        }
                    }
                    return acc;
                },            {}),
            )
                .sort(
                    (a, b) =>
                        layerGroupOrderConfig()[a[0]].order - layerGroupOrderConfig()[b[0]].order,
                )
                .reduce((acc, item) => {
                    if (Array.isArray(item[1])) {
                        if (item[1].length > 1 && item[0] !== 'blank') {
                            acc.push(item);
                        } else {
                            acc.push(...item[1]);
                        }
                    } else {
                        acc.push(item);
                    }
                    return acc;
                },      []);
        }
    }

    render(): false | JSX.Element {
        const t = template[globalConfig.templateFolder];

        return t ? t(this) : template.defaultTemplate(this);
    }
}

export default LayerSelect;
