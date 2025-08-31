import classnames from 'classnames';
import React from 'react';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

class MapSelectLanguageComponent extends WsReactBaseComponent {
    constructor(props) {
        super(props);
        this.state = {
            showSelectLanguage: false,
        };
    }

    get languageImagePath() {
        return (
            '/assets/images/language/' +
            (LanguageService.getSelectLanguage()
                ? LanguageService.getSelectLanguage().value
                : !!this.props.language.languages && !!this.props.language.languages.length
                ? this.props.language.languages.filter((el) => !!el.default)[0].value
                : '') +
            '.png'
        );
    }

    render() {
        return (
            <FlexBox
                row='center center'
                onClick={() =>
                    this.setState({ showSelectLanguage: !this.state.showSelectLanguage })
                }
                className={classnames('categories-filter__select-language')}
            >
                <img
                    className={classnames('categories-filter__select-language-image')}
                    src={this.languageImagePath}
                    alt={''}
                />
                <i
                    className={classnames(
                        'categories-filter__select-language-icon',
                        'material-icons',
                    )}
                >
                    arrow_drop_down
                </i>
                {!!this.state.showSelectLanguage && (
                    <div
                        onClick={() => this.setState({ showSelectLanguage: false })}
                        className={classnames('categories-filter__select-language-back')}
                    />
                )}
                {!!this.state.showSelectLanguage && (
                    <FlexBox
                        column='start stretch'
                        className={classnames('categories-filter__select-language-wrap')}
                    >
                        {!!this.props.language.languages &&
                            !!this.props.language.languages.length &&
                            this.props.language.languages.map(
                                (lang, key) =>
                                    lang.value !==
                                        (LanguageService.getSelectLanguage()
                                            ? LanguageService.getSelectLanguage().value
                                            : this.props.language.languages.filter(
                                                  (el) => !!el.default,
                                              )[0].value) && (
                                        <FlexBox
                                            key={key}
                                            row='center center'
                                            onClick={() => this.props.selectLanguageCallback(lang)}
                                            className={classnames(
                                                'categories-filter__select-language',
                                            )}
                                        >
                                            <img
                                                className={classnames(
                                                    'categories-filter__select-language-image',
                                                )}
                                                src={
                                                    '/assets/images/language/' + lang.value + '.png'
                                                }
                                                alt={''}
                                            />
                                        </FlexBox>
                                    ),
                            )}
                    </FlexBox>
                )}
            </FlexBox>
        );
    }
}

export default MapSelectLanguageComponent;
