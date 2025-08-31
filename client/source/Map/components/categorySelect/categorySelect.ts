import { ILanguage } from 'source/Global/interfaces/ILanguage';
import { LanguageService } from 'source/Global/services/languageService';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { getAvailableLandCategories } from '../../actions/categoriesActions';
import { CategorySelectTemplate } from './categorySelectTemplate';

interface ICategorySelectState {
    category: {
        value: {
            _id: string | null;
            title: any;
        };
        availableValues: any[];
    };
}

interface ICategorySelectProps {
    language: ILanguage[];
    disabled?: boolean;
}

export interface ICategorySelect {
    state: ICategorySelectState;
    props: ICategorySelectProps;
    onChangeCategory: (Category: any) => any;
    render(): false | JSX.Element;
}

export class CategorySelect
    extends BaseTSContainer<ICategorySelectProps, ICategorySelectState>
    implements ICategorySelect {
    state: ICategorySelectState = {
        category: {
            value: {
                _id: null,
                title: LanguageService.LANGUAGES_ITEMS.LAND_CATEGORY,
            },
            availableValues: [
                {
                    _id: null,
                    title: LanguageService.LANGUAGES_ITEMS.LAND_CATEGORY,
                },
            ],
        },
    };

    listener = () => {
        const newValue = Object.assign({}, this.state.category);
        newValue.value = {
            _id: null,
            title: LanguageService.LANGUAGES_ITEMS.LAND_CATEGORY,
        };
        this.setState({ category: newValue });
    };

    componentDidMount() {
        this.fetchCategorys();
        document.addEventListener('reset-filters', this.listener);
    }

    componentWillUnmount() {
        document.removeEventListener('reset-filters', this.listener);
    }

    async fetchCategorys() {
        const data = await getAvailableLandCategories();
        let newData = Object.assign({}, this.state.category);
        newData.availableValues = newData.availableValues.concat(data);
        this.setState({
            category: newData,
        });
    }

    onChangeCategory(category: any) {
        let newData = this.state.category;
        newData.value = JSON.parse(category);
        this.setState({
            category: newData,
        });
        const event = new CustomEvent('search-by-subcategories', {
            detail: {
                landCategory: newData.value._id,
            },
        });
        document.dispatchEvent(event);
    }

    render(): false | JSX.Element {
        return CategorySelectTemplate(this);
        // return false;
    }
}
