import classnames from 'classnames';
import { noun } from 'plural-ru';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { TemplateService } from '../../../Global/services/templateService';
import { ISearchPanelNN } from './searchPanelNNComponent';
// import { MunicipalAreaSelect } from '../municipalAreaSelect/municipalAreaSelect';

const searchPanelNNTemplate = (context: ISearchPanelNN) => (
    <>
        {context.widthMD() && (
            <FlexBox
                id='visible'
                className={classnames('category-filter-panel-nn__action-wrap')}
                row='end center'
            >
                <div
                    className={classnames('body-1', 'category-filter-panel-nn__action')}
                    data-template={TemplateService.getTemplateAttribute()}
                    onClick={context.props.resetFilters}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.CLEAR_ALL,
                    )}
                </div>
            </FlexBox>
        )}
        <FlexBox className={classnames('search-panel-nn')}>
            <input
                value={context.state.searchString ? context.state.searchString : ''}
                className={classnames('search-panel-nn__input')}
                placeholder={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SEARCH_PLACEHOLDER,
                )}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    context.updateState(event.target.value, 'searchString', () =>
                        context.props.updateSearchString(
                            context.state.searchString ? context.state.searchString : '',
                        ),
                    )
                }
            />
            {/* {
                context.widthMD() == true &&
                <>
                    <MunicipalAreaSelect />
                </>
            } */}
            {/* <select
                className={classnames(
                    'search-panel-nn__select',
                )}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => context.onChangeMunicipalArea(event.target.value ? event.target.value : null)}
            >
                {
                    !!context.state.municipalArea.availableValues && context.state.municipalArea.availableValues.map(municipalArea =>
                        <option
                            style={{ color: '#80c1ee' }}
                            value={ JSON.stringify(municipalArea) }
                        >
                            { municipalArea.title }
                        </option>,
                    )
                }
            </select> */}
            <ReactSVG
                className={classnames('search-panel-nn__search-icon')}
                path={'/assets/images/svg/Search.svg'}
            />
            <ReactSVG
                className={classnames('search-panel-nn__close-icon', {
                    'search-panel-nn__close-icon--hide': !context.state.searchString,
                })}
                onClick={context.closePanel}
                path={'/assets/images/svg/cross-circle.svg'}
            />
            {!!context.state.searchString && (
                <FlexBox row='start center'>
                    <FlexBox
                        className={classnames('search-panel-nn__count', 'body-1')}
                        flex
                        dataTemplate={TemplateService.getTemplateAttribute()}
                    >
                        {context.props.searchTotalCount
                            ? `Найдено ${noun(
                                  context.props.searchTotalCount,
                                  `${context.props.searchTotalCount} объект`,
                                  `${context.props.searchTotalCount} объекта`,
                                  `${context.props.searchTotalCount} объектов`,
                              )}`
                            : 'По вашему запросу ничего не найдено'}
                    </FlexBox>
                    <FlexBox
                        className={classnames('search-panel-nn__show-result', 'body-1')}
                        dataTemplate={TemplateService.getTemplateAttribute()}
                        onClick={() =>
                            context.updateState(!context.state.showResults, 'showResults')
                        }
                    >
                        {context.state.showResults
                            ? LanguageService.getItemBySelectLanguage(
                                  LanguageService.LANGUAGES_ITEMS.FILTER_PANEL.SHOW_RESULTS
                                      .SHOW_ON_MAP,
                              )
                            : LanguageService.getItemBySelectLanguage(
                                  LanguageService.LANGUAGES_ITEMS.FILTER_PANEL.SHOW_RESULTS
                                      .SHOW_LIST,
                              )}
                    </FlexBox>
                </FlexBox>
            )}
            <div
                className={classnames('base-scroll', 'search-panel-nn__result-wrap', {
                    'search-panel-nn__result-wrap--mobile-hide': !context.state.showResults,
                })}
                data-template={TemplateService.getTemplateAttribute()}
            >
                {!!context.props.searchItems.length && (
                    <FlexBox
                        className={classnames('search-panel-nn__count', 'body-1')}
                        flex
                        dataTemplate={TemplateService.getTemplateAttribute()}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.FILTER_PANEL.OTHER_RESULTS,
                        )}
                    </FlexBox>
                )}
                {context.props.searchItems.map((item: any, index: number) => (
                    <FlexBox
                        key={index}
                        column='start stretch'
                        className={classnames('search-panel-nn__result-item', {
                            'search-panel-nn__result-item--selected': !!item.selected,
                        })}
                        onClick={() => context.props.clickOnSearchElement(item)}
                    >
                        <div className={classnames('search-panel-nn__item-category', 'label')}>
                            {item.item.category
                                ? LanguageService.getItemBySelectLanguage(
                                      item.item.category.name,
                                      context.props.language.languages,
                                  )
                                : ''}
                        </div>
                        <div className={classnames('search-panel-nn__item-title', 'body-3')}>
                            {LanguageService.getItemBySelectLanguage(
                                item.item.title,
                                context.props.language.languages,
                            )}
                        </div>
                        <div className={classnames('search-panel-nn__item-address', 'caption')}>
                            {LanguageService.getItemBySelectLanguage(
                                item.item.address,
                                context.props.language.languages,
                            )}
                        </div>
                    </FlexBox>
                ))}
                {context.props.searchItems.length !== context.props.searchTotalCount && (
                    <FlexBox
                        onClick={context.props.goToNextPageSearch}
                        row='center center'
                        className={classnames('body-2', 'search-panel-nn__show-more')}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.SHOW_MORE,
                        )}
                    </FlexBox>
                )}
            </div>
        </FlexBox>
    </>
);

export { searchPanelNNTemplate };
