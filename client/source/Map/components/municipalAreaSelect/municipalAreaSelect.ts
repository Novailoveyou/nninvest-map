import { ILanguage } from 'source/Global/interfaces/ILanguage';
import { LanguageService } from 'source/Global/services/languageService';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { getAvailableMunicipalAreas } from '../../actions/categoriesActions';
import { municipalAreaSelectTemplate } from './municipalAreaSelectTemplate';

interface IMunicipalAreaSelectState {
    municipalArea: {
        value: {
            id: string | null;
            title: any;
        };
        availableValues: any[];
    };
}

interface IMunicipalAreaSelectProps {
    language: ILanguage[];
}

export interface IMunicipalAreaSelect {
    state: IMunicipalAreaSelectState;
    props: IMunicipalAreaSelectProps;
    onChangeMunicipalArea: (municipalArea: any) => any;
    checkUpperChar(word: string): string;
    render(): false | JSX.Element;
}

export class MunicipalAreaSelect
    extends BaseTSContainer<IMunicipalAreaSelectProps, IMunicipalAreaSelectState>
    implements IMunicipalAreaSelect {
    state: IMunicipalAreaSelectState = {
        municipalArea: {
            value: {
                id: null,
                title: LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
            },
            availableValues: [
                {
                    id: null,
                    title: LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                },
            ],
        },
    };

    listener = () => {
        let newData = Object.assign({}, this.state.municipalArea);
        newData.value = {
            id: null,
            title: LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
        };
        this.setState({ municipalArea: newData });
    };

    componentDidMount() {
        this.fetchMunicipalAreas();
        document.addEventListener('reset-filters', this.listener);
    }

    componentWillUnmount() {
        if (this.listener) document.removeEventListener('reset-filters', this.listener);
    }

    checkUpperChar(word: string) {
        const match = word.match(/[A-ZА-Я]{1,1}/);
        if (match) {
            return match[0];
        }
        return word.charAt(0);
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

    render(): false | JSX.Element {
        return municipalAreaSelectTemplate(this);
        // return false;
    }
}
