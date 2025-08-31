import { UtilService } from 'source/Global/services/utilService';
import { globalConfig } from '../../../config/globalConfig';
import BaseTSComponent from '../../../Global/baseTSComponent';
import { ILanguage } from '../../../Global/interfaces/ILanguage';
import { LanguageService } from '../../../Global/services/languageService';
import { template } from './templates';

export interface ILanguageSelectProps {
    language: ILanguage[];
    selectLanguage: (lang: any) => any;
}

export interface ILanguageSelectState {
    selectedLanguage: ILanguage | null;
    isShowSelectLang: boolean;
}

export interface ILanguageSelect {
    props: ILanguageSelectProps;
    state: ILanguageSelectState;
    menuRef: HTMLDivElement | null;

    cutLanguageName(): string;

    changeSelectedLanguage(selectedLanguage: ILanguage): void;

    toggleIsShow(): void;
    hide(): void;

    getCurLang(): any;
}

class LanguageSelect
    extends BaseTSComponent<ILanguageSelectProps, ILanguageSelectState>
    implements ILanguageSelect {
    displayedLanguageLength = 3;

    state: ILanguageSelectState = {
        selectedLanguage: null,
        isShowSelectLang: false,
    };

    menuRef: HTMLDivElement | null = null;

    componentDidMount() {
        this.getCurrentLanguage();
    }

    getCurrentLanguage = (): void => {
        const selectedLanguage = LanguageService.getSelectLanguage();

        this.setState({ selectedLanguage });
    };

    getCurLang() {
        return this.state.selectedLanguage ? this.state.selectedLanguage.value : null;
    }

    cutLanguageName = (): string => {
        if (!this.state.selectedLanguage || !this.state.selectedLanguage.name) return '';

        return this.state.selectedLanguage.publicName
            ? this.state.selectedLanguage.publicName.slice(0, this.displayedLanguageLength)
            : this.state.selectedLanguage.name.slice(0, this.displayedLanguageLength);
    };

    changeSelectedLanguage = (selectedLanguage: ILanguage): void => {
        this.props.selectLanguage(selectedLanguage);
        this.setState({ selectedLanguage }, () => {
            LanguageService.setSelectLanguage(selectedLanguage);
            this.toggleIsShow();
            // window.location.reload();
        });
    };

    toggleIsShow = (): void => {
        this.setState({ isShowSelectLang: !this.state.isShowSelectLang }, () => {
            if (this.state.isShowSelectLang && this.menuRef) {
                UtilService.handlerOutsideClick(
                    [this.menuRef],
                    () => this.setState({ isShowSelectLang: false }),
                    false,
                );
            }
        });
    };
    hide = (): void => {
        this.setState({ isShowSelectLang: false });
    };

    render(): false | JSX.Element {
        const t = template[globalConfig.templateFolder];

        return t ? t(this) : template.defaultTemplate(this);
    }
}

export default LanguageSelect;
