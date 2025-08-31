import React from 'react';
import Swipe from 'react-swipe-component';
import { ToastContainer } from 'react-toastify';
import { FlexBox } from 'ws-react-flex-layout';
import { Spinner } from '../../../Global/spinnerContainer';
import { FilterPanel } from '../../components/filterPanel/filterPanelComponent';
import HeaderTitle from '../../components/headerTitle/headerTitleComponent';
import MapBrowserInfoMessage from '../../components/mapBrowserInfoMessage/mapBrowserInfoMessage';
import { mapParentActionMobileTemplate } from '../../components/mapParentComponent/template/mapParentActionMobileTemplate';
import { mapParentActionTemplate } from '../../components/mapParentComponent/template/mapParentActionTemplate';
import { ObjectCard } from '../../components/objectCard/objectCardComponent';
import { PopupMobile } from '../../components/popupMobile/popupMobileComponent';
import { SearchPanel } from '../../components/searchPanel/searchPanelComponent';

const mapPageTemplate = (context) => (
    <FlexBox column='start start' className='main-wrap'>
        {<MapBrowserInfoMessage />}
        {/*обёртка для тултипов*/}
        <div className='main-page__map-marker-tooltip text-overflow' />

        {context.widthMD()
            ? mapParentActionTemplate(context, true)
            : mapParentActionMobileTemplate(context)}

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
            />
        )}

        <FlexBox flex={true} className='main-page-wrapper'>
            <div id='invest-map' className='main-page__map' />
            <HeaderTitle
                toggleMobileHideFilter={context.props.mapActions.toggleMobileHideFilter}
                toggleMobileHideSearch={context.props.mapActions.toggleMobileHideSearch}
                mobileHideFilter={context.props.map.mobileHideFilter}
                mobileHideSearch={context.props.map.mobileHideSearch}
                hideSelectObject={context.hideSelectObject}
                selectLanguage={context.selectLanguage}
                language={context.props.language}
            />
            <ObjectCard
                toggleShowFullInfoMarkerMobile={
                    context.props.mapActions.toggleShowFullInfoMarkerMobile
                }
                showFullInfoMarkerMobile={context.props.map.showFullInfoMarkerMobile}
                closeFullInfoMarkerMobile={context.closeFullInfoMarkerMobile}
                selectedObject={context.state.selectedObject}
                categories={context.state.filterCategories}
                searchString={context.state.searchString}
                leftView={context.state.leftView}
                language={context.props.language}
            />
            <SearchPanel
                selectedObject={context.state.selectedObject}
                language={context.props.language}
                mobileHideFilter={context.props.map.mobileHideFilter}
                mobileHideSearch={context.props.map.mobileHideSearch}
                clearSelectedObject={context.clearSelectedObject}
                searchString={context.state.searchString}
                updateSearchString={context.updateSearchStringInState}
                searchTotalCount={context.state.searchTotalCount}
                searchItems={context.state.searchItems}
                clickOnSearchElement={context.clickOnSearchElement}
                goToNextPageSearch={context.goToNextPageSearch}
            />
            <FilterPanel
                language={context.props.language}
                searchString={context.state.searchString}
                leftView={context.state.leftView}
                toggleLeftView={context.toggleLeftView}
                handlerClickShowAll={context.handlerClickShowAll}
                handlerClickHideAll={context.handlerClickHideAll}
                mobileHideFilter={context.props.map.mobileHideFilter}
                categories={context.state.filterCategories}
                saveCategories={context.state.saveCategories}
                isSelectedCategoryElements={context.state.isSelectedCategoryElements}
                onChangeHandler={context.changeCategoryFilter}
            />
        </FlexBox>
        <Spinner context={context} />
        <ToastContainer toastClassName='global-toast' position='bottom-right' />
    </FlexBox>
);

export default mapPageTemplate;
