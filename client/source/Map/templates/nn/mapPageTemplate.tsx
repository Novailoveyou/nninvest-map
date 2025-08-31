import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import Swipe from 'react-swipe-component';
import Helmet from 'react-helmet';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Tooltip } from 'react-tooltip';
import NnInvestLink from 'source/Map/components/nnInvestLink/nnInvestLinkComponent';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { TemplateService } from '../../../Global/services/templateService';
import { Spinner } from '../../../Global/spinnerContainer';
import FilterPanelNN from '../../components/filterPanelNN/filterPanelNNComponent';
import FullObjectInfoComponent from '../../components/fullObjectInfoDialog/fullObjectInfoDialog';
import LanguageSelect from '../../components/languageSelect/languageSelectComponent';
import LayerSelect from '../../components/layerSelect/layerSelectComponent';
import MapBrowserInfoMessage from '../../components/mapBrowserInfoMessage/mapBrowserInfoMessage';
import MapZoom from '../../components/mapZoom/mapZoomComponent';
import { ObjectCard } from '../../components/objectCard/objectCardComponent';
import { PopupMobile } from '../../components/popupMobile/popupMobileComponent';
import SharedLinkComponent from '../../components/sharedLink/sharedLinkComponent';
import ViewMode from '../../components/viewMode/viewModeComponent';

const mapPageTemplate = (context: any) => (
    <div>
        <Helmet>
            {window.location.href.includes('/ru/map') && (
                <script src='//code.jivo.ru/widget/de04plXnWN' async></script>
            )}
            {window.location.href.includes('/en/map') && (
                <script src='//code.jivo.ru/widget/S5dA0ZB14S' async></script>
            )}
        </Helmet>
        {/* <div
            className={classnames('test-title-container')}
            style={!context.widthMD() ? { bottom: 57 } : {}}
        >
            <div
                className={classnames('test-title-content')}
            >
                Сервис работает в режиме тестовой эксплуатации
            </div>
        </div> */}
        {/* {!context.widthMD() && (
            <FlexBox
                className={classnames(
                    'top-action-panel__alert',
                    'top-action-panel__alert--md'
                )}
            >
                {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.OBJECTS_ALERT)}
            </FlexBox>
        )} */}
        {!context.widthMD() && (
            <PopupMobile
                swipeMobilePopup={context.swipeMobilePopupCallback}
                showFullInfoMarkerMobile={context.props.map.showFullInfoMarkerMobile}
                toggleShowFullInfoMarkerMobile={
                    context.props.mapActions.toggleShowFullInfoMarkerMobile
                }
                language={context.props.language}
                swipeComponent={Swipe}
                selectedObject={context.state.selectedObject}
                selectedMunicipalArea={context.state.selectedMunicipalArea}
            />
        )}
        <div id='invest-map' className='main-page__map' />
        <ObjectCard
            toggleShowFullInfoMarkerMobile={context.props.mapActions.toggleShowFullInfoMarkerMobile}
            showFullInfoMarkerMobile={context.props.map.showFullInfoMarkerMobile}
            closeFullInfoMarkerMobile={context.closeFullInfoMarkerMobile}
            selectedObject={context.state.selectedObject}
            selectedMunicipalArea={context.state.selectedMunicipalArea}
            searchString={context.state.searchString}
            leftView={context.state.leftView}
            language={context.props.language}
            categories={context.state.filterCategories}
            municipalAreas={context.state.allAvailableMunicipalAreas}
            share={context.shared}
        />
        <Spinner context={context} />
        <ToastContainer toastClassName='global-toast' position='top-right' />
        {<MapBrowserInfoMessage />}
        <FilterPanelNN
            showAllObjectByMap={context.showAllObjectByMap}
            preExpandedCategories={context.state.preExpandedCategories}
            toggleLeftView={context.toggleLeftView}
            language={context.props.language}
            selectedObject={context.state.selectedObject}
            searchTotalCount={context.state.searchTotalCount}
            searchString={context.state.searchString}
            municipalAreas={context.state.municipalAreas}
            clickOnMunicipalAreaItem={context.clickOnMunicipalAreaItem}
            updateSearchString={context.updateSearchStringInState}
            categoriesCounts={context.state.categoriesCounts}
            searchItems={context.state.searchItems}
            clickOnSearchElement={context.clickOnSearchElement}
            goToNextPageSearch={context.goToNextPageSearch}
            handlerClickShowAll={context.handlerClickShowAll}
            handlerClickHideAll={context.handlerClickHideAll}
            getObjectsList={context.getObjectsList}
            categories={context.state.filterCategories}
            saveCategories={context.state.saveCategories}
            isSelectedCategoryElements={context.state.isSelectedCategoryElements}
            onChangeHandler={context.changeCategoryFilter}
            shareMapHandler={context.shared}
            selectLanguage={context.selectLanguage}
            selectedLayer={context.selectedLayer}
            availableLayers={context.availableLayers}
            toggleGeoJson={context.toggleGeoJson}
            regionOn={context.regionOn}
            availableWMSLayers={context.state.availableWMSLayers}
            selectWMSLayer={context.selectWMSLayer}
            mapCentered={() => context.mapCentered()}
            mapObjectsList={context.state.mapObjectsList}
            subCategoriesFilters={context.state.subCategoriesFilters}
            selectedMunicipalArea={context.state.selectedMunicipalArea}
        />
        <MapZoom
            isMain={true}
            disabledZoomIn={context.state.disabledZoomIn}
            disabledZoomOut={context.state.disabledZoomOut}
            mapZoomIn={context.mapZoomIn}
            mapZoomOut={context.mapZoomOut}
        />
        {/* Блок верхних кнопок действий */}
        <FlexBox node={'section'} row={'end ctr'} className={classnames('top-action-panel')}>
            {/* <FlexBox
                className={classnames(
                    'top-action-panel__alert',
                    { 'top-action-panel__alert--expand': context.state.leftView }
                )}
            >
                {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.OBJECTS_ALERT)}
            </FlexBox> */}
            <div
                data-tooltip-id='top-panel-tooltip'
                data-tooltip-content={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.INVEST_PORTAL,
                )}
            >
                <NnInvestLink></NnInvestLink>
            </div>
            <div
                data-tooltip-id='top-panel-tooltip'
                data-tooltip-content={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.CENTER_MAP,
                )}
            >
                <FlexBox
                    node={'button'}
                    row='ctr'
                    className={classnames(
                        'top-action-panel__action-button',
                        'top-action-panel__action-button--full-width',
                    )}
                    onClick={() => context.mapCentered()}
                    dataTemplate={TemplateService.getTemplateAttribute()}
                >
                    <ReactSVG path={'/assets/images/svg/settings/ic_location_area_nn_32px.svg'} />
                </FlexBox>
            </div>
            <LayerSelect
                isShow={context.state.isShowLayerSelect}
                availableWMSLayers={context.state.availableWMSLayers.filter(
                    (item) => !item.isCoverage,
                )}
                onLayerSelect={context.selectWMSLayer}
                isCoverageList={false}
            />
            {/* TODO: Coverage Layers  */}
            <LayerSelect
                isShow={context.state.isShowCoverageLayerSelect}
                availableWMSLayers={context.state.availableWMSLayers.filter(
                    (item) => item.isCoverage,
                )}
                onLayerSelect={context.selectWMSLayer}
                isCoverageList
            />
            <div
                data-tooltip-id='top-panel-tooltip'
                data-tooltip-content={LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.LINK_TITLE,
                )}
            >
                <FlexBox
                    node={'button'}
                    row='ctr'
                    className={classnames('top-action-panel__action-button')}
                    onClick={() => context.shared()}
                    dataTemplate={TemplateService.getTemplateAttribute()}
                >
                    <ReactSVG path={'/assets/images/svg/settings/round-share-24px.svg'} />
                </FlexBox>
            </div>
            <ViewMode
                isShow={context.state.isShowViewMode}
                availableLayers={context.availableLayers}
                onSelectMode={context.selectedLayer}
                regionOn={context.regionOn}
                toggleRegion={context.toggleGeoJson}
            />
            <LanguageSelect
                language={context.props.language.languages}
                selectLanguage={context.selectLanguage}
            />
        </FlexBox>
        <Tooltip
            id='top-panel-tooltip'
            opacity={1}
            variant='light'
            offset={20}
            closeEvents={{
                mouseleave: true,
                blur: true,
                click: true,
                dblclick: true,
                mouseup: true,
            }}
        />
        {/* Модальное окно поделиться картой */}
        {!!context.state.sharedLink && (
            <SharedLinkComponent
                link={context.state.sharedLink}
                closeCallback={() => context.setState({ sharedLink: null })}
            />
        )}
        {!!context.state.selectedObject && context.state.isShowFullObjectinfoDialog && (
            <FullObjectInfoComponent
                object={context.state.selectedObject}
                industries={context.state.industries}
                landCategories={context.state.landCategories}
                landTenures={context.state.landTenures}
                typeOfOwnerships={context.state.typeOfOwnerships}
                municipalAreas={context.state.allAvailableMunicipalAreas}
                language={context.props.language.languages}
                closeCallback={() => context.setState({ isShowFullObjectinfoDialog: false })}
            />
        )}
    </div>
);

export default mapPageTemplate;
