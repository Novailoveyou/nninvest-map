import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { ILanguage } from '../../../../../Global/interfaces/ILanguage';
import { TemplateService } from '../../../../../Global/services/templateService';
import { ILanguageSelect } from '../../languageSelectComponent';
import { LanguageService } from 'source/Global/services/languageService';

const languageSelectTemplate = (context: ILanguageSelect) => {
    return (
        <FlexBox
            row={'start ctr'}
            className={classnames('language-select', 'top-action-panel__action-button')}
            dataTemplate={TemplateService.getTemplateAttribute()}
        >
            <div ref={(node: HTMLDivElement | null) => (context.menuRef = node)}>
                <FlexBox
                    row={'start ctr'}
                    className={classnames('language-select', 'top-action-panel__action-button')}
                    dataTemplate={TemplateService.getTemplateAttribute()}
                >
                    <button
                        className={classnames('language-select__toggle-trigger')}
                        onClick={() => context.toggleIsShow()}
                        data-tooltip-id='top-panel-tooltip'
                        data-tooltip-content={LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.SELECT_LANG,
                        )}
                    >
                        <span
                            className={classnames(
                                'language-select__toggle-trigger-lang-name',
                                'body-4-white',
                            )}
                        >
                            {context.cutLanguageName()}
                        </span>
                    </button>
                    {!!context.state.isShowSelectLang && (
                        <ul className={'language-select__list'}>
                            {!!context.props.language.length &&
                                context.props.language.map((language: ILanguage, key: number) => (
                                    <FlexBox
                                        key={key}
                                        node={'li'}
                                        row={'start ctr'}
                                        className={classnames('language-select__list-item', {
                                            'language-select__list-item--selected':
                                                context.getCurLang() === language.value,
                                        })}
                                        onClick={() => context.changeSelectedLanguage(language)}
                                    >
                                        <span
                                            className={classnames(
                                                'language-select__list-item-name',
                                                'body-4-accent',
                                            )}
                                        >
                                            {language.publicName}
                                        </span>
                                    </FlexBox>
                                ))}
                        </ul>
                    )}
                </FlexBox>
            </div>
        </FlexBox>
    );
};

export default languageSelectTemplate;
