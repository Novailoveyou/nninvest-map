import classnames from 'classnames';
import React from 'react';
import ScrollArea from 'react-scrollbar';
import { FlexBox } from 'ws-react-flex-layout';
import { MapCategoryFilter } from '../mapCategoryFilter/mapCategoryFilter';
import { FilterPanelInterface } from './filterPanelComponent';

const filterPanelTemplate = (context: FilterPanelInterface) => (
    <>
        {/* Синенькая панелька со стрелочкой */}
        {context.widthMD() && !context.props.searchString && (
            <FlexBox
                row='start center'
                className={classnames('main-page__filter-panel-arrow', {
                    'main-page__filter-panel-arrow--left-view': context.props.leftView,
                })}
            >
                <div className='main-page__filter-check' onClick={context.props.toggleLeftView}>
                    <i className='material-icons'>
                        {context.props.leftView ? 'keyboard_arrow_right' : 'keyboard_arrow_left'}
                    </i>
                </div>
                {/* {
                    !context.props.leftView &&
                    <FlexBox
                        row="center center"
                        className={classnames(
                            'main-page__objects-total-count',
                            'body-2',
                            'main-page__action-in-filter-panel',
                        )}
                        onClick={context.props.handlerClickShowAll}
                    >
                        {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.SHOW_ALL)} ({context.props.mapObjectsListLength})
                    </FlexBox>
                }
                {
                    !context.props.leftView &&
                    <FlexBox
                        flex={true}
                    />
                }
                {
                    !context.props.leftView &&
                    <FlexBox
                        row="center center"
                        className={classnames(
                            'main-page__clear-filter-button',
                            'body-2',
                            'main-page__action-in-filter-panel',
                        )}
                        onClick={context.props.handlerClickHideAll}
                    >
                        {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.HIDE_ALL)}
                    </FlexBox>
                } */}
            </FlexBox>
        )}
        {/* Основная панелька фильтров */}
        {!context.props.searchString && (
            <ScrollArea
                className={classnames('main-page__filter-panel', {
                    'main-page__filter-panel--left-view': context.props.leftView,
                    'main-page__filter-panel--mobile-view': !context.widthMD(),
                    'main-page__filter-panel--mobile-view-hide':
                        !context.widthMD() && context.props.mobileHideFilter,
                })}
            >
                {context.props.categories ? (
                    <MapCategoryFilter
                        selectedCheck={true}
                        leftView={context.props.leftView}
                        categories={context.props.categories}
                        saveCategories={context.props.saveCategories}
                        language={context.props.language}
                        isSelectedCategoryElements={context.props.isSelectedCategoryElements}
                        onChangeHandler={context.props.onChangeHandler}
                    />
                ) : null}
            </ScrollArea>
        )}
    </>
);

export { filterPanelTemplate };
