import classnames from 'classnames';
import React from 'react';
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
                className={classnames('marker-popup__wrapper-mobile')}
                style={{
                    display:
                        !!context.props.selectedObject && !context.props.showFullInfoMarkerMobile
                            ? 'block'
                            : 'none',
                }}
            >
                {!!context.props.selectedObject && (
                    <div className='marker-popup__wrapper-mobile--wrap'>
                        <FlexBox row='start center'>
                            <FlexBox
                                flex={true}
                                className={classnames('body-2', 'main-page__search-item--type')}
                                style={{
                                    color: context.props.selectedObject.item.type.color,
                                }}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.type,
                                    context.props.language.languages,
                                )}
                            </FlexBox>
                            <i
                                className={classnames(
                                    'material-icons',
                                    'pointer',
                                    'marker-popup__wrapper-mobile--icon',
                                )}
                                onClick={() => context.props.toggleShowFullInfoMarkerMobile(true)}
                            >
                                crop_free
                            </i>
                        </FlexBox>
                        <div className={classnames('body-2', 'main-page__search-item--title')}>
                            {LanguageService.getItemBySelectLanguage(
                                context.props.selectedObject.item.title,
                                context.props.language.languages,
                            )}
                        </div>
                        <div className={classnames('body-1', 'main-page__search-item--address')}>
                            {LanguageService.getItemBySelectLanguage(
                                context.props.selectedObject.item.address,
                                context.props.language.languages,
                            )}
                        </div>
                    </div>
                )}
            </div>,
        )}
    </>
);

export default popupMobileTemplate;
