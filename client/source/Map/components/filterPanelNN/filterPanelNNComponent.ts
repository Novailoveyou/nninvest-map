import { RouteComponentProps, withRouter } from 'react-router-dom';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { UtilService } from '../../../Global/services/utilService';
import { filterPanelNNTemplate } from './filterPanelNNTemplate';
import { LanguageService } from 'source/Global/services/languageService';
import { layerGroupOrderConfig } from './layerGroupOrderConfig';

interface IFilterPanelNNProps extends RouteComponentProps {
    language: any;
    selectedObject: any;
    searchTotalCount: any;
    searchItems: any[];
    municipalAreas: any[];
    searchString: string | null;
    mapObjectsList: any[];
    preExpandedCategories: number[];
    regionOn: boolean;
    categoriesCounts: object;
    categories: any[];
    saveCategories: any[];
    availableLayers: any[];
    availableWMSLayers: any[];
    isSelectedCategoryElements: boolean;
    subCategoriesFilters: any;
    selectedMunicipalArea: any;
    handlerClickShowAll: () => any;
    handlerClickHideAll: () => any;
    mapCentered: () => any;
    onChangeHandler: (filterValue: any) => any;
    goToNextPageSearch: () => any;
    clickOnSearchElement: (item: any) => any;
    clickOnMunicipalAreaItem: (item: any) => any;
    updateSearchString: (
        searchString: string,
        toggleMobileHideSearch?: boolean,
        stateOnly?: boolean,
    ) => any;
    toggleLeftView: () => any;
    selectLanguage: (lang: any) => any;
    selectedLayer: (value: any) => any;
    selectWMSLayer: (value: any) => any;
    toggleGeoJson: () => any;
    shareMapHandler: () => void;
    getObjectsList: (params: any) => void;
    showAllObjectByMap?: any;
}

interface IFilterPanelNNState {
    fullView: boolean;
    fullViewSearch: boolean;
    fullViewCategory: boolean;
    showMenu: boolean;
    showSelectLanguage: boolean;
    showWMSLayers: boolean;
    showCoverageLayers: boolean;
    showLayers: boolean;
    showLegends: boolean;
}

export interface IFilterPanelNN {
    props: IFilterPanelNNProps;
    state: IFilterPanelNNState;
    menuRef: HTMLDivElement | null;
    layers: any[];
    closeFullPanel: () => any;
    closeSearchPanel: () => any;
    showMenu: () => any;
    clickOnMenu: (callback: any) => any;

    render(): false | JSX.Element;

    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;

    setState(param: any): void;

    widthMD(): boolean;

    width1024(): boolean;

    width990(): boolean;
}

export class FilterPanelNN
    extends BaseTSContainer<IFilterPanelNNProps, IFilterPanelNNState>
    implements IFilterPanelNN
{
    menuRef: HTMLDivElement | null = null;
    state: IFilterPanelNNState = {
        fullView: !this.width1024(),
        fullViewSearch: false,
        fullViewCategory: true,
        showMenu: false,
        showSelectLanguage: false,
        showWMSLayers: false,
        showCoverageLayers: false,
        showLayers: false,
        showLegends: false,
    };

    componentDidMount() {
        if (this.width1024()) {
            this.props.toggleLeftView();
        }
    }

    resetFilters = () => {
        this.props.handlerClickShowAll();
        this.props.updateSearchString('', undefined, true);
        const event = new CustomEvent('reset-filters');
        document.dispatchEvent(event);
    };

    /**
     * Закрываем панель
     */
    closeFullPanel = () => {
        this.setState(
            {
                fullView: false,
                fullViewSearch: false,
                fullViewCategory: false,
            },
            () => {
                this.props.toggleLeftView();
            },
        );
    };

    /**
     * Закрываем панель
     */
    closeSearchPanel = () => {
        this.setState({
            fullView: !this.width990(),
            fullViewSearch: false,
            fullViewCategory: false,
        });
    };

    /**
     * Открыть меню
     */
    showMenu = () => {
        if (!!this.state.showMenu) {
            return;
        }
        this.setState(
            {
                showMenu: true,
            },
            () => {
                if (!this.menuRef) {
                    return;
                }
                UtilService.handlerOutsideClick(
                    [this.menuRef],
                    () => this.setState({ showMenu: false }),
                    false,
                );
            },
        );
    };

    get layers(): any[] {
        if (this.state.showCoverageLayers) {
            return Object.entries(
                this.props.availableWMSLayers
                    .filter(
                        (layer) =>
                            layer.item.availableLanguages[
                                LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : LanguageService.DEFAULT_LANGUAGE.value
                            ],
                    )
                    .filter((layer) => layer.isCoverage)
                    .map((layer: any) => ({
                        title: LanguageService.getItemBySelectLanguage(layer.item.title),
                        onClick: () => this.props.selectWMSLayer(layer),
                        isSelect: () => !!layer.on,
                        icon: layer.icon,
                    }))
                    .reduce((acc, layer) => {
                        let name = layer.title.trim() || 'Остальные';
                        if (name) {
                            name = name.slice(0, name.indexOf(' '));
                            if (acc[name]) {
                                acc[name].push(layer);
                            } else {
                                acc[name] = [layer];
                            }
                        }
                        return acc;
                    }, {}),
            );
        } else {
            return Object.entries(
                this.props.availableWMSLayers
                    .filter(
                        (layer) =>
                            layer.item.availableLanguages[
                                LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : LanguageService.DEFAULT_LANGUAGE.value
                            ],
                    )
                    .filter((layer) => !layer.isCoverage)
                    .map((layer: any) => ({
                        title: LanguageService.getItemBySelectLanguage(layer.item.title),
                        group: LanguageService.getItemBySelectLanguage(layer.group),
                        icon: layer.icon,
                        onClick: () => this.props.selectWMSLayer(layer),
                        isSelect: () => !!layer.on,
                    }))
                    .reduce((acc, layer) => {
                        let name = layer.group || 'blank';
                        if (name) {
                            if (acc[name]) {
                                acc[name].push(layer);
                            } else {
                                acc[name] = [layer];
                            }
                        }
                        return acc;
                    }, {}),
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
                }, []);
        }
    }

    /**
     * Клик в меню. Что делать?
     */
    clickOnMenu = (callback: any) => {
        this.setState(
            {
                showMenu: false,
            },
            () => {
                callback();
            },
        );
    };

    render(): false | JSX.Element {
        return filterPanelNNTemplate(this);
    }
}

export default withRouter(FilterPanelNN);
