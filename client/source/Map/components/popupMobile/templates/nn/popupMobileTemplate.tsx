import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../../Global/services/languageService';
import { PopupMobileInterface } from '../../popupMobileComponent';

const popupMobileTemplate = (context: PopupMobileInterface) => (
    <>
        {/* попап в мобильной версии */}
        {React.createElement(
            context.props.swipeComponent,
            {
                mouseSwipe: true,
                onSwipedDown: context.props.swipeMobilePopup,
            },
            <div
                className={classnames('marker-popup-nn__wrapper-mobile')}
                style={{
                    display:
                        (!!context.props.selectedMunicipalArea || !!context.props.selectedObject) &&
                        !context.props.showFullInfoMarkerMobile
                            ? 'block'
                            : 'none',
                }}
            >
                {!!context.props.selectedObject && (
                    <>
                        <FlexBox
                            row={'sb start'}
                            className={classnames('marker-popup-nn__wrapper-mobile-header')}
                        >
                            <div
                                className={classnames(
                                    'label',
                                    'text-overflow',
                                    'marker-popup-nn__wrapper-mobile-object-category',
                                )}
                                title={LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.category.name,
                                    context.props.language.languages,
                                )}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.category.name,
                                    context.props.language.languages,
                                )}
                            </div>
                            <ReactSVG
                                svgClassName={classnames(
                                    'pointer',
                                    'marker-popup-nn__wrapper-mobile-full-info-icon',
                                )}
                                path={'assets/images/svg/ic_frame.svg'}
                                onClick={() => context.props.toggleShowFullInfoMarkerMobile(true)}
                            />
                        </FlexBox>
                        <div
                            className={classnames(
                                'body-3',
                                'marker-popup-nn__wrapper-mobile-object-title',
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                context.props.selectedObject.item.title,
                                context.props.language.languages,
                            )}
                        </div>
                        <div
                            className={classnames(
                                'caption',
                                'marker-popup-nn__wrapper-mobile-object-address',
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                context.props.selectedObject.item.address,
                                context.props.language.languages,
                            )}
                        </div>
                    </>
                )}
                {!!context.props.selectedMunicipalArea && (
                    <>
                        <FlexBox
                            row={'sb start'}
                            className={classnames('marker-popup-nn__wrapper-mobile-header')}
                        >
                            <div
                                className={classnames(
                                    'label',
                                    'text-overflow',
                                    'marker-popup-nn__wrapper-mobile-object-category',
                                )}
                                title={LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                                    context.props.language.languages,
                                )}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                                    context.props.language.languages,
                                )}
                            </div>
                            <ReactSVG
                                svgClassName={classnames(
                                    'pointer',
                                    'marker-popup-nn__wrapper-mobile-full-info-icon',
                                )}
                                path={'assets/images/svg/ic_frame.svg'}
                                onClick={() => context.props.toggleShowFullInfoMarkerMobile(true)}
                            />
                        </FlexBox>
                        <div
                            className={classnames(
                                'body-3',
                                'marker-popup-nn__wrapper-mobile-object-title',
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                context.props.selectedMunicipalArea.title,
                                context.props.language.languages,
                            )}
                        </div>
                        {/* <div
                                className={classnames(
                                    'caption',
                                    'marker-popup-nn__wrapper-mobile-object-address',
                                )}
                            >
                                {LanguageService.getItemBySelectLanguage(context.props.selectedObject.item.address, context.props.language.languages)}
                            </div> */}
                    </>
                )}
            </div>,
        )}
    </>
);

export default popupMobileTemplate;
