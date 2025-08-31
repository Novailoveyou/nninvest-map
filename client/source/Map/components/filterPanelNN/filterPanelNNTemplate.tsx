import classnames from 'classnames';
import React from 'react';
import { Accordion, AccordionItem, AccordionItemPanel } from 'react-accessible-accordion';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { TemplateService } from '../../../Global/services/templateService';
import CategoryFilterNN from '../categoryFilterNN/categoryFilterNNComponent';
import { colors } from '../mapParentComponent/layer.style';
import SearchPanelNN from '../searchPanelNN/searchPanelNNComponent';
import SelectEntityMobile from '../selectEntityMobile/selectEntityMobileComponent';
import { IFilterPanelNN } from './filterPanelNNComponent';

const filterPanelNNTemplate = (context: IFilterPanelNN) => (
    <>
        <FlexBox
            className={classnames('filter-panel-nn', {
                'filter-panel-nn--full-view': context.state.fullView,
                'filter-panel-nn--hide':
                    !!context.props.selectedObject || !!context.props.selectedMunicipalArea,
                'filter-panel-nn--auto-height':
                    context.state.fullView && context.state.fullViewSearch,
            })}
        >
            <FlexBox
                className={classnames('filter-panel-nn-not-full-wrap', {
                    'filter-panel-nn-not-full-wrap--hide':
                        context.state.fullView || context.width990(),
                })}
                column='start center'
            >
                <img
                    src='/assets/images/nngerb.png'
                    className={classnames('filter-panel-nn-not-full-wrap__logo')}
                />
                <ReactSVG
                    className={classnames('filter-panel-nn-not-full-wrap__icon')}
                    onClick={() => {
                        context.updateState(true, 'fullView');
                        context.updateState(true, 'fullViewCategory');
                        context.updateState(false, 'fullViewSearch');
                        context.props.toggleLeftView();
                    }}
                    path={'/assets/images/svg/Search.svg'}
                />
                <ReactSVG
                    className={classnames('filter-panel-nn-not-full-wrap__icon')}
                    onClick={() => {
                        context.updateState(true, 'fullView');
                        context.updateState(true, 'fullViewCategory');
                        context.updateState(false, 'fullViewSearch');
                        context.props.toggleLeftView();
                    }}
                    path={'/assets/images/svg/preferences.svg'}
                />
                <FlexBox flex />
                <FlexBox
                    row='center center'
                    className={classnames('filter-panel-nn-not-full-wrap__arrow-wrap')}
                    onClick={() => {
                        context.updateState(true, 'fullView');
                        context.updateState(true, 'fullViewCategory');
                        context.updateState(false, 'fullViewSearch');
                        context.props.toggleLeftView();
                    }}
                >
                    <ReactSVG path={'/assets/images/svg/Right.svg'} />
                </FlexBox>
            </FlexBox>
            <FlexBox
                className={classnames('filter-panel-nn-full-wrap', {
                    'filter-panel-nn-full-wrap--hide': !context.state.fullView,
                })}
                column='start start'
            >
                <FlexBox
                    id='header'
                    className={classnames('filter-panel-nn-full-wrap__header')}
                    style={{ cursor: 'pointer' }}
                    row='start center'
                >
                    <img
                        src='/assets/images/nngerb.png'
                        className={classnames('filter-panel-nn-full-wrap__logo')}
                        onClick={() => context.props.history.push('/map')}
                    />
                    <div
                        className={classnames('logo', 'filter-panel-nn-full-wrap__title')}
                        data-template={TemplateService.getTemplateAttribute()}
                        onClick={() => context.props.history.push('/map')}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.MASTER_TITLE,
                        )}
                    </div>
                    <FlexBox
                        row='center center'
                        className={classnames('filter-panel-nn-full-wrap__arrow-wrap')}
                        shrink='0'
                        onClick={context.closeFullPanel}
                    >
                        <ReactSVG path={'/assets/images/svg/Right.svg'} />
                    </FlexBox>
                </FlexBox>
                <div
                    id='search'
                    className={classnames('filter-panel-nn-full-wrap__search-wrap', {
                        'filter-panel-nn-full-wrap__search-wrap--hide':
                            !context.state.fullViewSearch,
                    })}
                >
                    <SearchPanelNN
                        resetFilters={context.resetFilters}
                        language={context.props.language}
                        selectedObject={context.props.selectedObject}
                        searchTotalCount={context.props.searchTotalCount}
                        municipalAreas={context.props.municipalAreas}
                        updateSearchString={(searchString: string) => {
                            if (!searchString) {
                                context.closeSearchPanel();
                            }
                            context.props.updateSearchString(searchString);
                        }}
                        searchItems={context.props.searchItems}
                        clickOnMunicipalAreaItem={context.props.clickOnMunicipalAreaItem}
                        clickOnSearchElement={context.props.clickOnSearchElement}
                        goToNextPageSearch={context.props.goToNextPageSearch}
                    />
                </div>
                <div
                    className={classnames(
                        'filter-panel-nn-full-wrap__category-wrap',
                        'filter-panel-nn-full-wrap__category-wrap-all',
                        {
                            'filter-panel-nn-full-wrap__category-wrap--hide-mobile':
                                !context.state.fullViewCategory,
                            'filter-panel-nn-full-wrap__category-wrap--hide':
                                !!context.props.searchString,
                        },
                    )}
                >
                    <CategoryFilterNN
                        resetFilters={context.resetFilters}
                        subCategoriesFilters={context.props.subCategoriesFilters}
                        language={context.props.language}
                        preExpandedCategories={context.props.preExpandedCategories}
                        handlerClickShowAll={context.props.handlerClickShowAll}
                        handlerClickHideAll={context.props.handlerClickHideAll}
                        mapObjectsList={context.props.mapObjectsList}
                        getObjectsList={context.props.getObjectsList}
                        categories={context.props.categories}
                        categoriesCounts={context.props.categoriesCounts}
                        saveCategories={context.props.saveCategories}
                        isSelectedCategoryElements={context.props.isSelectedCategoryElements}
                        onChangeHandler={context.props.onChangeHandler}
                        closeCallback={() => {
                            context.updateState(false, 'fullView');
                            context.updateState(false, 'fullViewCategory');
                            context.updateState(false, 'fullViewSearch');
                            context.props.toggleLeftView();
                        }}
                    />
                </div>
            </FlexBox>
            <FlexBox
                className={classnames('filter-panel-nn-mobile-wrap', {
                    'filter-panel-nn-mobile-wrap--hide': context.state.fullView,
                })}
                row='space-between center'
            >
                <ReactSVG
                    className={classnames('filter-panel-nn-mobile-wrap__icon')}
                    onClick={() => {
                        context.updateState(true, 'fullView');
                        context.updateState(true, 'fullViewCategory');
                        context.updateState(false, 'fullViewSearch');
                        context.props.toggleLeftView();
                    }}
                    path={'/assets/images/svg/preferences.svg'}
                />
                <ReactSVG
                    className={classnames('filter-panel-nn-mobile-wrap__icon')}
                    onClick={() => {
                        context.updateState(true, 'fullView');
                        context.updateState(true, 'fullViewSearch');
                        context.updateState(false, 'fullViewCategory');
                        context.props.toggleLeftView();
                    }}
                    path={'/assets/images/svg/Search.svg'}
                />
                <ReactSVG
                    className={classnames('filter-panel-nn-mobile-wrap__icon')}
                    path={'/assets/images/svg/share.svg'}
                    onClick={() => context.props.shareMapHandler()}
                />
                <ReactSVG
                    className={classnames('filter-panel-nn-mobile-wrap__icon')}
                    onClick={context.showMenu}
                    path={'/assets/images/svg/menu.svg'}
                />
                {!!context.state.showMenu && (
                    <div
                        ref={(node: HTMLDivElement | null) => (context.menuRef = node)}
                        className={classnames('filter-panel-nn-mobile-wrap__menu-wrap')}
                    >
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() => {
                                const a = document.createElement('a');
                                a.href = LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.INVEST_PORTAL_LINK,
                                );
                                a.target = '_blank';
                                a.click();
                            }}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.INVEST_PORTAL,
                            )}
                        </FlexBox>
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() => context.clickOnMenu(() => context.props.mapCentered())}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.CENTER_MAP,
                            )}
                        </FlexBox>
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() =>
                                context.clickOnMenu(() =>
                                    context.updateState(true, 'showWMSLayers'),
                                )
                            }
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.ADDICTIONAL_LAYERS,
                            )}
                        </FlexBox>
                        {/* TODO: Coverage Layers */}
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() =>
                                context.clickOnMenu(() =>
                                    context.updateState(true, 'showCoverageLayers'),
                                )
                            }
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.COVERAGE_AREA,
                            )}
                        </FlexBox>
                        {!!context.props.availableWMSLayers.filter((el) => el.on).length && (
                            <FlexBox
                                row='start center'
                                className={classnames(
                                    'body-3--secondary',
                                    'text-overflow',
                                    'filter-panel-nn-mobile-wrap__menu-item',
                                )}
                                onClick={() =>
                                    context.clickOnMenu(() =>
                                        context.updateState(true, 'showLegends'),
                                    )
                                }
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.LEGEND.MASTER,
                                )}
                            </FlexBox>
                        )}
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() =>
                                context.clickOnMenu(() => context.updateState(true, 'showLayers'))
                            }
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.SELECT_MAP,
                            )}
                        </FlexBox>
                        <FlexBox
                            row='start center'
                            className={classnames(
                                'body-3--secondary',
                                'text-overflow',
                                'filter-panel-nn-mobile-wrap__menu-item',
                            )}
                            onClick={() =>
                                context.clickOnMenu(() =>
                                    context.updateState(true, 'showSelectLanguage'),
                                )
                            }
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.CHANGE_LANG,
                            )}
                        </FlexBox>
                    </div>
                )}
            </FlexBox>
        </FlexBox>
        {!!context.state.showSelectLanguage && (
            <SelectEntityMobile
                closeModal={() => context.updateState(false, 'showSelectLanguage')}
                title={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SELECT_LANG,
                )}
                items={
                    !!context.props.language.languages && !!context.props.language.languages.length
                        ? context.props.language.languages.map((lang: any) => ({
                              title: lang.name,
                              onClick: () => {
                                  context.props.selectLanguage(lang);
                                  context.setState({
                                      showSelectLanguage: false,
                                  });
                              },
                              isSelect: () =>
                                  lang.value ===
                                  (LanguageService.getSelectLanguage()
                                      ? LanguageService.getSelectLanguage().value
                                      : context.props.language.languages.filter(
                                            (el: any) => !!el.default,
                                        )[0].value),
                          }))
                        : []
                }
                empty={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.ENTITY_EMPTY,
                )}
            />
        )}
        {!!context.state.showLayers && (
            <SelectEntityMobile
                closeModal={() => context.updateState(false, 'showLayers')}
                title={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SELECT_MAP,
                )}
                items={
                    !!context.props.availableLayers && !!context.props.availableLayers.length
                        ? context.props.availableLayers
                              .map((item: any) => ({
                                  title: LanguageService.getItemBySelectLanguage(item),
                                  onClick: () => context.props.selectedLayer(item.value),
                                  isSelect: () => !!item.on,
                              }))
                              .concat({
                                  title: LanguageService.getItemBySelectLanguage(
                                      LanguageService.LANGUAGES_ITEMS.DISTRICTS,
                                  ),
                                  onClick: () => context.props.toggleGeoJson(),
                                  isSelect: () => !!context.props.regionOn,
                              })
                        : []
                }
                empty={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.ENTITY_EMPTY,
                )}
            />
        )}
        {!!context.state.showWMSLayers && (
            <SelectEntityMobile
                closeModal={() => context.updateState(false, 'showWMSLayers')}
                title={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.ADDICTIONAL_LAYERS,
                )}
                items={
                    !!context.props.availableWMSLayers &&
                    !!context.props.availableWMSLayers.length &&
                    context.props.availableWMSLayers.filter(
                        (layer) =>
                            layer.item.availableLanguages[
                                LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : LanguageService.DEFAULT_LANGUAGE.value
                            ],
                    ).length &&
                    context.props.availableWMSLayers.some((layer) => !layer.isCoverage)
                        ? context.layers
                        : []
                }
                empty={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.LAYERS_EMPTY,
                )}
            />
        )}
        {!!context.state.showCoverageLayers && (
            <SelectEntityMobile
                closeModal={() => context.updateState(false, 'showCoverageLayers')}
                title={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.COVERAGE_AREA,
                )}
                items={
                    !!context.props.availableWMSLayers &&
                    !!context.props.availableWMSLayers.length &&
                    context.props.availableWMSLayers.filter(
                        (layer) =>
                            layer.item.availableLanguages[
                                LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : LanguageService.DEFAULT_LANGUAGE.value
                            ],
                    ).length &&
                    context.props.availableWMSLayers.some((layer) => layer.isCoverage)
                        ? context.layers
                        : []
                }
                empty={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.LAYERS_EMPTY,
                )}
            />
        )}
        {!!context.state.showLegends && (
            <SelectEntityMobile
                closeModal={() => context.updateState(false, 'showLegends')}
                title={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.LEGEND.MASTER,
                )}
                items={[]}
                withoutCheckWrap
                empty={
                    <FlexBox
                        column='start start'
                        className={classnames('filter-panel-nn-mobile-wrap__legends-wrap')}
                    >
                        {/* {
                            context.props.availableWMSLayers.filter(el => el.on)
                                .map((layer: any, index: number) =>
                                    layer.item.layers.map((layerName: string, i: number) =>
                                        <img
                                            key={index + i}
                                            src={`${layer.item.url}?REQUEST=GetLegendGraphic&VERSION=${layer.item.version}&FORMAT=image/png&LAYER=${layerName}`}
                                        />,
                                    ),
                                )
                        } */}
                        {context.props.availableWMSLayers
                            .filter((el) => el.on)
                            .filter(
                                (layer) => layer.item.id !== '7d156ebc-a2ee-4751-98e2-040150d447e3',
                            )
                            .map((layer: any, index: number) => {
                                const current = Object.entries(colors).find((item) =>
                                    layer.item.url.includes(item[0]),
                                );
                                if (current) {
                                    return current[1].map((leg) => (
                                        <div
                                            className={classnames(
                                                'filter-panel-nn__legends-items-wrap__row',
                                            )}
                                        >
                                            <svg
                                                width='25'
                                                height='25'
                                                viewBox='0 0 25 25'
                                                xmlns='http://www.w3.org/2000/svg'
                                            >
                                                {leg.type === 'image' ? (
                                                    <image
                                                        x='9'
                                                        y='7'
                                                        width='8'
                                                        height='8'
                                                        href={leg.href}
                                                    />
                                                ) : leg.type === 'line' ? (
                                                    <line
                                                        strokeWidth='4'
                                                        strokeDasharray={leg.dashArray}
                                                        stroke={leg.color}
                                                        x1='0'
                                                        y1='11'
                                                        x2='25'
                                                        y2='11'
                                                    />
                                                ) : leg.type === 'rect' ? (
                                                    <rect
                                                        stroke={leg.color}
                                                        fill={leg.fill}
                                                        strokeWidth='2'
                                                        x='0'
                                                        y='7'
                                                        width='25'
                                                        height='8'
                                                    />
                                                ) : leg.type === 'circle-rect' ? (
                                                    <rect
                                                        stroke={leg.color}
                                                        fill={leg.fill}
                                                        strokeWidth='1.5'
                                                        x='9'
                                                        y='7'
                                                        width='8'
                                                        height='8'
                                                    />
                                                ) : (
                                                    <circle
                                                        cx='13'
                                                        cy='13'
                                                        r='4'
                                                        strokeWidth='1'
                                                        fill={leg.fill}
                                                        stroke={leg.color}
                                                    />
                                                )}
                                            </svg>
                                            <span
                                                style={{
                                                    marginLeft: '6px',
                                                    fontFamily: 'GeometriaMedium,sans-serif',
                                                }}
                                            >
                                                -{' '}
                                                {LanguageService.getItemBySelectLanguage(
                                                    leg.name || layer.item.title,
                                                ).toLowerCase()}
                                            </span>
                                        </div>
                                    ));
                                }
                                return null;
                            })}
                    </FlexBox>
                }
            />
        )}
        {!!context.props.availableWMSLayers.filter(
            (el) => el.on && el.item.id !== '7d156ebc-a2ee-4751-98e2-040150d447e3',
        ).length && (
            <FlexBox row='center center' className={classnames('filter-panel-nn__legends-wrap')}>
                <ReactSVG
                    className={classnames('filter-panel-nn__legends-wrap-icon')}
                    path={'/assets/images/svg/ant-design_info-circle-fill.svg'}
                />
                <FlexBox
                    column='start start'
                    className={classnames('base-scroll', 'filter-panel-nn__legends-items-wrap')}
                >
                    {context.props.availableWMSLayers
                        .filter((el) => el.on)
                        .filter((layer) => layer.item.id !== '7d156ebc-a2ee-4751-98e2-040150d447e3')
                        .map((layer: any, index: number) => {
                            const current = Object.entries(colors).find((item) =>
                                layer.item.url.includes(item[0]),
                            );
                            if (current) {
                                return current[1].map((leg) => (
                                    <div
                                        className={classnames(
                                            'filter-panel-nn__legends-items-wrap__row',
                                        )}
                                    >
                                        <svg
                                            width='25'
                                            height='25'
                                            viewBox='0 0 25 25'
                                            xmlns='http://www.w3.org/2000/svg'
                                        >
                                            {leg.type === 'image' ? (
                                                <image
                                                    x='9'
                                                    y='7'
                                                    width='8'
                                                    height='8'
                                                    href={leg.href}
                                                />
                                            ) : leg.type === 'line' ? (
                                                <line
                                                    strokeWidth='4'
                                                    strokeDasharray={leg.dashArray}
                                                    stroke={leg.color}
                                                    x1='0'
                                                    y1='11'
                                                    x2='25'
                                                    y2='11'
                                                />
                                            ) : leg.type === 'rect' ? (
                                                <rect
                                                    stroke={leg.color}
                                                    fill={leg.fill}
                                                    strokeWidth='2'
                                                    x='0'
                                                    y='7'
                                                    width='25'
                                                    height='8'
                                                />
                                            ) : leg.type === 'circle-rect' ? (
                                                <rect
                                                    stroke={leg.color}
                                                    fill={leg.fill}
                                                    strokeWidth='1.5'
                                                    x='9'
                                                    y='7'
                                                    width='8'
                                                    height='8'
                                                />
                                            ) : (
                                                <circle
                                                    cx='13'
                                                    cy='13'
                                                    r='4'
                                                    strokeWidth='1'
                                                    fill={leg.fill}
                                                    stroke={leg.color}
                                                />
                                            )}
                                        </svg>
                                        <span
                                            style={{
                                                marginLeft: '6px',
                                                fontFamily: 'GeometriaMedium,sans-serif',
                                            }}
                                        >
                                            -{' '}
                                            {LanguageService.getItemBySelectLanguage(
                                                leg.name || layer.item.title,
                                            ).toLowerCase()}
                                        </span>
                                    </div>
                                ));
                            }
                            return null;
                        })}
                </FlexBox>
            </FlexBox>
        )}
    </>
);

export { filterPanelNNTemplate };
