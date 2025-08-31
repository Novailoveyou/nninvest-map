import BaseTSContainer from '../../../Global/baseTSContainer';
import { searchPanelNNTemplate } from './searchPanelNNTemplate';
import { getAvailableMunicipalAreas } from '../../actions/categoriesActions';
import { LanguageService } from 'source/Global/services/languageService';

interface ISearchPanelNNProps {
    language: any;
    selectedObject: any;
    searchTotalCount: any;
    searchItems: any[];
    municipalAreas: any[];
    goToNextPageSearch: () => any;
    clickOnMunicipalAreaItem: (item: any) => any;
    clickOnSearchElement: (item: any) => any;
    updateSearchString: (searchString: string, toggleMobileHideSearch?: boolean) => any;
    resetFilters: () => any;
}

interface ISearchPanelNNState {
    searchString: string | null;
    showResults: boolean;
    municipalArea: {
        value: {
            id: string | null;
            title: string;
        };
        availableValues: any[];
    };
}

export interface ISearchPanelNN {
    props: ISearchPanelNNProps;
    state: ISearchPanelNNState;
    closePanel: () => any;
    onChangeMunicipalArea: (municipalArea: any) => any;
    render(): false | JSX.Element;
    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;
    setState(param: any): void;

    widthMD(): boolean;
}

export class SearchPanelNN
    extends BaseTSContainer<ISearchPanelNNProps, ISearchPanelNNState>
    implements ISearchPanelNN
{
    state: ISearchPanelNNState = {
        searchString: null,
        showResults: true,
        municipalArea: {
            value: {
                id: null,
                title: LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                ),
            },
            availableValues: [
                {
                    id: null,
                    title: LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                    ),
                },
            ],
        },
    };

    listener = () => {
        let newData = Object.assign({}, this.state.municipalArea);
        newData.value = {
            id: null,
            title: LanguageService.getItemBySelectLanguage(
                LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
            ),
        };
        this.setState({ searchString: null, municipalArea: newData });
    };
    componentDidMount() {
        this.fetchMunicipalAreas();
        document.addEventListener('reset-filters', this.listener);
    }

    componentWillUnmount() {
        if (this.listener) document.removeEventListener('reset-filters', this.listener);
    }

    async fetchMunicipalAreas() {
        const data = await getAvailableMunicipalAreas();
        let newData = Object.assign({}, this.state.municipalArea);
        newData.availableValues = newData.availableValues.concat(data);
        this.setState({
            municipalArea: newData,
        });
    }

    onChangeMunicipalArea(municipalArea: any) {
        let newData = this.state.municipalArea;
        newData.value = JSON.parse(municipalArea);
        this.setState({
            municipalArea: newData,
        });
        const event = new CustomEvent('search-by-subcategories', {
            detail: {
                municipalArea: newData.value.id,
            },
        });
        document.dispatchEvent(event);
    }

    /**
     * Закрываем панель
     */
    closePanel = () => {
        this.setState(
            {
                searchString: null,
            },
            () => this.props.updateSearchString(''),
        );
    };

    render(): false | JSX.Element {
        return searchPanelNNTemplate(this);
    }
}

export default SearchPanelNN;
