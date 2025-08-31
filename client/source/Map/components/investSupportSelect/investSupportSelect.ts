import { ILanguage } from 'source/Global/interfaces/ILanguage';
// import { LanguageService } from 'source/Global/services/languageService';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { getAvailableInvestSupport } from '../../actions/categoriesActions';
import { investSupportSelectTemplate } from './investSupportSelectTemplate';

interface IInvestSupportSelectState {
    isInvestSupport: boolean;
}

interface IInvestSupportSelectProps {
    language: ILanguage[];
    isInvestSupport: boolean;
    updateInvestSupport: boolean;
}

export interface IInvestSupportSelect {
    state: IInvestSupportSelectState;
    props: IInvestSupportSelectProps;
    onChangeInvestSupport: (isInvestSupport: any) => any;
    render(): false | JSX.Element;
}

export class InvestSupportSelect
    extends BaseTSContainer<IInvestSupportSelectProps, IInvestSupportSelectState>
    implements IInvestSupportSelect
{
    state: IInvestSupportSelectState = {
        isInvestSupport: false,
    };

    listener = () => {
        this.setState({ isInvestSupport: false });
    };

    componentDidMount() {
        document.addEventListener('reset-filters', this.listener);
    }

    componentWillUnmount() {
        if (this.listener) document.removeEventListener('reset-filters', this.listener);
    }

    onChangeInvestSupport(flag: boolean = false) {
        this.setState({ isInvestSupport: flag });
        const event = new CustomEvent('search-by-subcategories', {
            detail: {
                isInvestSupport: flag,
            },
        });
        document.dispatchEvent(event);
    }

    render(): false | JSX.Element {
        return investSupportSelectTemplate(this);
        // return false;
    }
}
