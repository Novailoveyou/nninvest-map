import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import MapSelectLanguageComponent from '../../components/mapSelectLanguage/mapSelectLanguage';
import { HeaderTitleInterface } from './headerTitleComponent';

const headerTitleTemplate = (context: HeaderTitleInterface) => (
    <div>
        {/* иконка свёрнутых фильтров в мобильной вёрстке */}
        {!context.widthMD() && context.props.mobileHideFilter && context.props.mobileHideSearch && (
            <FlexBox
                row='center center'
                className={classnames(
                    'categories-filter__collapse-button--hide',
                    'categories-filter__collapse-button--filter',
                )}
                onClick={context.handlerClickMobileFilterIcon}
            >
                <ReactSVG
                    className={classnames('categories-filter__collapse-button--icon')}
                    path={'/assets/images/svg/settings/baseline-tune-24px.svg'}
                />
            </FlexBox>
        )}
        {/* иконка поиска в мобильной вёрстке */}
        {!context.widthMD() && context.props.mobileHideFilter && context.props.mobileHideSearch && (
            <FlexBox
                row='center center'
                className={classnames('categories-filter__collapse-button--hide')}
                onClick={context.handlerClickMobileSearchIcon}
            >
                <ReactSVG
                    className={classnames('categories-filter__collapse-button--icon')}
                    path={'/assets/images/svg/settings/baseline-search-24px.svg'}
                />
            </FlexBox>
        )}
        {/* Развёрнутая заглавная панелька */}
        {(context.widthMD() ||
            (!context.props.mobileHideFilter && context.props.mobileHideSearch)) && (
            <div
                className={classnames('main-page__filter-panel-title', {
                    'main-page__filter-panel-title--mobile-view': !context.widthMD(),
                })}
                onClick={context.handlerClickMobileFilterTitle}
            >
                <FlexBox row='start center' className={classnames('categories-filter__header')}>
                    {!context.widthMD() && (
                        <div className={classnames('categories-filter__collapse-button')}>
                            <ReactSVG
                                className={classnames('categories-filter__collapse-button--icon', {
                                    'categories-filter__collapse-button--icon-selected':
                                        !context.props.mobileHideFilter,
                                })}
                                path={'/assets/images/svg/settings/icon_Filter_24px.svg'}
                            />
                        </div>
                    )}
                    {context.widthMD() && (
                        <div className={classnames('categories-filter__logo')}>
                            <img src='/assets/images/khabkraigerb.png' />
                        </div>
                    )}
                    {context.widthMD() ? (
                        <div className={classnames('categories-filter__title', 'title')}>
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.TITLE,
                            )}
                            <br />
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.SUB_TITLE,
                            )}
                        </div>
                    ) : (
                        <div
                            className={classnames(
                                'categories-filter__title',
                                'categories-filter__title--mobile-view',
                                'title',
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.APPLY_FILTER,
                            )}
                        </div>
                    )}
                    {!!context.widthMD() && (
                        <MapSelectLanguageComponent
                            language={context.props.language}
                            selectLanguageCallback={context.props.selectLanguage}
                        />
                    )}
                </FlexBox>
            </div>
        )}
    </div>
);

export { headerTitleTemplate };
