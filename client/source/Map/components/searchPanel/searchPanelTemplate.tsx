import classnames from 'classnames';
import React from 'react';
import ScrollArea from 'react-scrollbar';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { SearchPanelInterface } from './searchPanelComponent';

const searchPanelTemplate = (context: SearchPanelInterface) => (
    <>
        {/* Панель поиска */}
        {!!(
            !!context.widthMD() ||
            (context.props.mobileHideFilter && !context.props.mobileHideSearch)
        ) && (
            <FlexBox
                row='start center'
                className={classnames('main-page__filter-search', {
                    'main-page__filter-search--mobile-view': !context.widthMD(),
                })}
            >
                {!!context.props.selectedObject && !context.widthMD() ? (
                    <i
                        className={classnames(
                            'material-icons',
                            'main-page__filter-search--search-icon',
                            'pointer',
                        )}
                        onClick={context.props.clearSelectedObject}
                    >
                        arrow_back
                    </i>
                ) : (
                    <i
                        className={classnames(
                            'material-icons',
                            'main-page__filter-search--search-icon',
                        )}
                    >
                        search
                    </i>
                )}
                <FlexBox flex={true}>
                    <input
                        placeholder={LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.SEARCH_PLACEHOLDER,
                        )}
                        value={context.props.searchString ? context.props.searchString : ''}
                        onChange={(e: any) =>
                            context.props.updateSearchString(
                                !!e && !!e.target && !!e.target.value ? e.target.value : '',
                            )
                        }
                        className={classnames('main-page__filter-search--input')}
                    />
                </FlexBox>
                {(!!context.props.searchString || !context.widthMD()) && (
                    <i
                        onClick={() => context.props.updateSearchString('', true)}
                        className={classnames(
                            'material-icons',
                            'main-page__filter-search--close-icon',
                        )}
                    >
                        close
                    </i>
                )}
            </FlexBox>
        )}
        {/* Синенькая панелька с количеством найденых элементов */}
        {!!context.props.searchString &&
            !!(
                !!context.widthMD() ||
                (context.props.mobileHideFilter &&
                    !context.props.mobileHideSearch &&
                    !context.props.selectedObject)
            ) && (
                <FlexBox
                    row='start center'
                    className={classnames('main-page__filter-panel-arrow', {
                        'main-page__filter-panel-arrow--mobile-view': !context.widthMD(),
                    })}
                >
                    <span className={classnames('body-2', 'main-page__filter-panel-arrow--title')}>
                        Найдено {context.props.searchTotalCount}
                    </span>
                </FlexBox>
            )}
        {/* Основная панелька результатов поиска */}
        {!!context.props.searchString &&
            !!(
                !!context.widthMD() ||
                (context.props.mobileHideFilter &&
                    !context.props.mobileHideSearch &&
                    !context.props.selectedObject)
            ) && (
                <ScrollArea
                    className={classnames('main-page__filter-panel', {
                        'main-page__filter-panel--mobile-view': !context.widthMD(),
                        'main-page__filter-panel--mobile-view-search': !context.widthMD(),
                    })}
                >
                    {context.props.searchItems.map((item, key) => (
                        <div
                            onClick={() => context.props.clickOnSearchElement(item)}
                            className={classnames('main-page__search-item', {
                                'main-page__search-item--selected': !!item.selected,
                            })}
                            key={key}
                        >
                            <div
                                className={classnames('body-2', 'main-page__search-item--type')}
                                style={{
                                    color: item.item.type.color,
                                }}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    item.item.type,
                                    context.props.language.languages,
                                )}
                            </div>
                            <div className={classnames('body-2', 'main-page__search-item--title')}>
                                {LanguageService.getItemBySelectLanguage(
                                    item.item.title,
                                    context.props.language.languages,
                                )}
                            </div>
                            <div
                                className={classnames('body-1', 'main-page__search-item--address')}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    item.item.address,
                                    context.props.language.languages,
                                )}
                            </div>
                        </div>
                    ))}
                    {context.props.searchItems.length !== context.props.searchTotalCount && (
                        <FlexBox
                            onClick={context.props.goToNextPageSearch}
                            row='center center'
                            className={classnames('body-2', 'main-page__search-item--show-button')}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.SHOW_MORE,
                            )}
                        </FlexBox>
                    )}
                </ScrollArea>
            )}
    </>
);

export { searchPanelTemplate };
