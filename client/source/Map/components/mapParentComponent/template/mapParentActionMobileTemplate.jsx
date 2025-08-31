import classnames from 'classnames';
import React from 'react';
import ScrollArea from 'react-scrollbar';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../Global/services/languageService';
import SharedLinkComponent from '../../sharedLink/sharedLinkComponent';

const mapParentActionMobileTemplate = (context) => (
    <div className={classnames('map-parent-action-mobile')}>
        {!!context.state.sharedLink && (
            <SharedLinkComponent
                link={context.state.sharedLink}
                closeCallback={() => context.setState({ sharedLink: null })}
            />
        )}
        {!context.state.showMobileContextMenu ? (
            <FlexBox
                row='center center'
                className={classnames('map-parent-action-mobile__menu')}
                onClick={context.openContextMenuMobile}
            >
                <ReactSVG path={'/assets/images/svg/settings/baseline-more_horiz-24px.svg'} />
            </FlexBox>
        ) : (
            <div
                ref={(node) => (context.contextMenuWrap = node)}
                className={classnames('map-parent-action-mobile__menu-wrap')}
            >
                <FlexBox
                    row='start center'
                    className={classnames('map-parent-action-mobile__menu-item-wrap')}
                    onClick={() => {
                        context.closeContextMenuMobile();
                        context.shared();
                    }}
                >
                    <div className={classnames('map-parent-action-mobile__menu-item-icon')}>
                        <ReactSVG path={'/assets/images/svg/settings/round-share-24px.svg'} />
                    </div>
                    <FlexBox
                        flex={true}
                        className={classnames('map-parent-action-mobile__menu-item-title')}
                    >
                        Поделиться картой
                    </FlexBox>
                </FlexBox>
                <div className={classnames('map-parent-action-mobile__menu-item-separate')} />
                <FlexBox
                    row='start center'
                    className={classnames('map-parent-action-mobile__menu-item-wrap')}
                    onClick={() => {
                        context.closeContextMenuMobile();
                        context.mapCentered();
                    }}
                >
                    <div
                        className={classnames(
                            'map-parent-action-mobile__menu-item-icon',
                            'map-parent-action-mobile__menu-item-icon--max-icon',
                        )}
                    >
                        <ReactSVG path={'/assets/images/svg/settings/ic_location_area_32px.svg'} />
                    </div>
                    <FlexBox
                        flex={true}
                        className={classnames('map-parent-action-mobile__menu-item-title')}
                    >
                        Хабаровский край
                    </FlexBox>
                </FlexBox>
                <FlexBox
                    row='start center'
                    className={classnames('map-parent-action-mobile__menu-item-wrap')}
                    onClick={() => {
                        context.closeContextMenuMobile();
                        context.setState({
                            openAllLayerSelected: true,
                        });
                    }}
                >
                    <div className={classnames('map-parent-action-mobile__menu-item-icon')}>
                        <ReactSVG path={'/assets/images/svg/settings/icon_Layer_24px.svg'} />
                    </div>
                    <FlexBox
                        flex={true}
                        className={classnames('map-parent-action-mobile__menu-item-title')}
                    >
                        Дополнительные слои
                    </FlexBox>
                </FlexBox>
                <FlexBox
                    row='start center'
                    className={classnames('map-parent-action-mobile__menu-item-wrap')}
                    onClick={() => {
                        context.closeContextMenuMobile();
                        context.setState({
                            openLayerSelected: true,
                        });
                    }}
                >
                    <div className={classnames('map-parent-action-mobile__menu-item-icon')}>
                        <ReactSVG path={'/assets/images/svg/settings/round-map-24px.svg'} />
                    </div>
                    <FlexBox
                        flex={true}
                        className={classnames('map-parent-action-mobile__menu-item-title')}
                    >
                        Выбор карты
                    </FlexBox>
                </FlexBox>
                <div className={classnames('map-parent-action-mobile__menu-item-separate')} />
                <FlexBox
                    row='start center'
                    className={classnames('map-parent-action-mobile__menu-item-wrap')}
                    onClick={() => {
                        context.closeContextMenuMobile();
                        context.setState({
                            showSelectLanguage: true,
                        });
                    }}
                >
                    <div className={classnames('map-parent-action-mobile__menu-item-icon')}>
                        <img src={context.languageImagePath} />
                    </div>
                    <FlexBox
                        flex={true}
                        className={classnames('map-parent-action-mobile__menu-item-title')}
                    >
                        Изменить язык
                    </FlexBox>
                </FlexBox>
            </div>
        )}

        {!!context.state.showSelectLanguage && (
            <FlexBox
                column='start stretch'
                className={classnames(
                    'categories-filter__select-language-wrap',
                    'categories-filter__select-language-wrap--mobile-view',
                )}
            >
                {!!context.props.language.languages &&
                    !!context.props.language.languages.length &&
                    context.props.language.languages.map(
                        (lang, key) =>
                            lang.value !==
                                (LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : context.props.language.languages.filter(
                                          (el) => !!el.default,
                                      )[0].value) && (
                                <FlexBox
                                    key={key}
                                    row='center center'
                                    onClick={() => {
                                        context.selectLanguage(lang);
                                        context.setState({
                                            showSelectLanguage: false,
                                        });
                                    }}
                                    className={classnames('categories-filter__select-language')}
                                >
                                    <img
                                        className={classnames(
                                            'categories-filter__select-language-image',
                                        )}
                                        src={'/assets/images/language/' + lang.value + '.png'}
                                    />
                                </FlexBox>
                            ),
                    )}
            </FlexBox>
        )}

        {/* выпадающая менюшка выбора загруженых слоёв */}
        <ScrollArea
            horizontal={false}
            className={classnames(
                'all-layer-selected__items-wrap',
                'all-layer-selected__items-wrap--mobile-view',
                'all-layer-selected__items-wrap--scroll',
            )}
            style={{
                display: context.state.openAllLayerSelected ? 'block' : 'none',
            }}
        >
            <FlexBox row='end center' className={classnames('layer-selected__close-wrap')}>
                <ReactSVG
                    path={'/assets/images/svg/settings/ic_filter_clear.svg'}
                    onClick={() => {
                        context.setState({
                            openLayerSelected: false,
                            openAllLayerSelected: false,
                        });
                    }}
                />
            </FlexBox>
            {!!context.state.availableWMSLayers &&
            !!context.state.availableWMSLayers.length &&
            context.state.availableWMSLayers.filter(
                (layer) =>
                    layer.item.availableLanguages[
                        LanguageService.getSelectLanguage()
                            ? LanguageService.getSelectLanguage().value
                            : LanguageService.DEFAULT_LANGUAGE.value
                    ],
            ).length ? (
                context.state.availableWMSLayers
                    .filter(
                        (layer) =>
                            layer.item.availableLanguages[
                                LanguageService.getSelectLanguage()
                                    ? LanguageService.getSelectLanguage().value
                                    : LanguageService.DEFAULT_LANGUAGE.value
                            ],
                    )
                    .map((layer, key) => (
                        <div
                            key={key}
                            className={classnames('layer-selected__item', 'body-1', {
                                'layer-selected__item--selected': layer.on,
                            })}
                            onClick={() => context.selectWMSLayer(layer)}
                        >
                            <div>{LanguageService.getItemBySelectLanguage(layer.item.title)}</div>
                        </div>
                    ))
            ) : (
                <div
                    className={classnames(
                        'layer-selected__item',
                        'layer-selected__item--disabled',
                        'body-1',
                    )}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.LAYERS_EMPTY,
                    )}
                </div>
            )}
        </ScrollArea>

        {(!!context.state.openLayerSelected ||
            !!context.state.openAllLayerSelected ||
            !!context.state.showSelectLanguage) && (
            <div
                className={classnames('layer-selected--back')}
                onClick={() => {
                    context.setState({
                        openLayerSelected: false,
                        openAllLayerSelected: false,
                        showSelectLanguage: false,
                    });
                    context.props.mapActions.toggleShowFullInfoMarkerMobile(false);
                }}
            />
        )}

        <div
            className={classnames(
                'layer-selected__items-wrap',
                'layer-selected__items-wrap--mobile-view',
            )}
            style={{
                display: context.state.openLayerSelected ? 'block' : 'none',
            }}
        >
            <FlexBox row='end center' className={classnames('layer-selected__close-wrap')}>
                <ReactSVG
                    path={'/assets/images/svg/settings/ic_filter_clear.svg'}
                    onClick={() => {
                        context.setState({
                            openLayerSelected: false,
                            openAllLayerSelected: false,
                        });
                    }}
                />
            </FlexBox>
            {!!context.availableLayers &&
                !!context.availableLayers.length &&
                context.availableLayers.map((item, key) => (
                    <div
                        key={key}
                        className={classnames('layer-selected__item', 'body-1', {
                            'layer-selected__item--selected': item.on,
                        })}
                        onClick={() => {
                            if (item.on) {
                                return;
                            }
                            context.selectedLayer(item.value);
                        }}
                    >
                        <div
                            className={classnames('layer-selected__item--check', {
                                'layer-selected__item--check-selected': !!item.on,
                            })}
                        >
                            <ReactSVG path={'/assets/images/svg/settings/' + item.icon} />
                        </div>
                        <div>{LanguageService.getItemBySelectLanguage(item)}</div>
                    </div>
                ))}
            <div className='layer-selected__separator' />
            <div
                className={classnames('layer-selected__item', 'body-1', {
                    'layer-selected__item--selected': context.regionOn,
                })}
                onClick={() => context.toggleGeoJson()}
            >
                <div
                    className={classnames('layer-selected__item--check', {
                        'layer-selected__item--check-selected': !!context.regionOn,
                    })}
                >
                    <ReactSVG path={'/assets/images/svg/settings/ic_Layer_area_24px.svg'} />
                </div>
                <div>
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.DISTRICTS,
                    )}
                </div>
            </div>
        </div>
    </div>
);

export { mapParentActionMobileTemplate };
