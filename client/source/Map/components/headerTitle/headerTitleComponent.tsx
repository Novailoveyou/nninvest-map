import { WsReactBaseComponent } from 'ws-react-base-components';
import { headerTitleTemplate } from './headerTitleTemplate';

interface HeaderTitleProps {
    language: any;
    mobileHideFilter: boolean;
    mobileHideSearch: boolean;
    toggleMobileHideFilter: (flag: boolean) => any;
    toggleMobileHideSearch: (flag: boolean) => any;
    hideSelectObject: () => any;
    selectLanguage: (lang: any) => any;
}

export interface HeaderTitleInterface {
    props: HeaderTitleProps;
    handlerClickMobileFilterIcon: () => any;
    handlerClickMobileSearchIcon: () => any;
    handlerClickMobileFilterTitle: () => any;
    render(): false | JSX.Element;
    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;
    setState(param: any): void;
    widthMD(): boolean;
}

export class HeaderTitle
    extends WsReactBaseComponent<HeaderTitleProps, {}>
    implements HeaderTitleInterface {
    /**
     * Обработчик клика по заголовку фильтров в мобильной версии
     */
    handlerClickMobileFilterTitle = () => {
        if (this.widthMD()) {
            return;
        }
        this.props.toggleMobileHideFilter(!this.props.mobileHideFilter);
    };

    /**
     * Обработчик клика по иконке фильтров в мобильной версии
     */
    handlerClickMobileFilterIcon = () => {
        this.props.toggleMobileHideFilter(!this.props.mobileHideFilter);
        this.props.hideSelectObject();
    };

    /**
     * Обработчик клика по иконке поиска в мобильной версии
     */
    handlerClickMobileSearchIcon = () => {
        this.props.toggleMobileHideSearch(!this.props.mobileHideSearch);
        this.props.hideSelectObject();
    };

    render(): false | JSX.Element {
        return headerTitleTemplate(this);
    }
}

export default HeaderTitle;
