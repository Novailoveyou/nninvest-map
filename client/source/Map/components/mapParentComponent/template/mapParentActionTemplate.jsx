import classnames from 'classnames';
import React from 'react';
import ScrollArea from 'react-scrollbar';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../Global/services/languageService';
import { TemplateService } from '../../../../Global/services/templateService';
import MapZoom from '../../mapZoom/mapZoomComponent';
import SharedLinkComponent from '../../sharedLink/sharedLinkComponent';

const mapParentActionTemplate = (context, isMain = false) => (
    <div>
        <MapZoom
            isMain={isMain}
            disabledZoomIn={context.state.disabledZoomIn}
            disabledZoomOut={context.state.disabledZoomOut}
            mapZoomIn={context.mapZoomIn}
            mapZoomOut={context.mapZoomOut}
        />
        {/* кнопочка поделиться картой */}
        {!!isMain && (
            <FlexBox
                row='center center'
                className={classnames('map-shared', 'map-shared--absolute')}
                onClick={() => context.shared()}
            >
                <ReactSVG path={'/assets/images/svg/settings/round-share-24px.svg'} />
            </FlexBox>
        )}
        {!!context.state.sharedLink && (
            <SharedLinkComponent
                link={context.state.sharedLink}
                closeCallback={() => context.setState({ sharedLink: null })}
            />
        )}
        {/* кнопочка центрирования карты */}
        <FlexBox
            row='center center'
            className={classnames('map-center', {
                'map-center--absolute': !isMain,
            })}
            onClick={() => context.mapCentered()}
            dataTemplate={TemplateService.getTemplateAttribute()}
        >
            <ReactSVG
                path={
                    TemplateService.isNn()
                        ? '/assets/images/svg/settings/ic_location_area_nn_32px.svg'
                        : '/assets/images/svg/settings/ic_location_area_32px.svg'
                }
            />
        </FlexBox>
        {/* кнопочка открывания выбора загруженых слоёв */}
        <FlexBox
            row='center center'
            className={classnames('all-layer-selected', {
                'all-layer-selected--selected': context.state.openAllLayerSelected,
                'all-layer-selected--absolute': !isMain,
            })}
        >
            <ReactSVG path={'/assets/images/svg/settings/icon_Layer_24px.svg'} />
        </FlexBox>
        {/* выпадающая менюшка выбора загруженых слоёв */}
        <ScrollArea
            horizontal={false}
            className={classnames(
                'all-layer-selected__items-wrap',
                'all-layer-selected__items-wrap--scroll',
                {
                    'all-layer-selected__items-wrap--absolute': !isMain,
                },
            )}
            style={{
                display: context.state.openAllLayerSelected ? 'block' : 'none',
            }}
        >
            {!!context.state.availableWMSLayers &&
            !!context.state.availableWMSLayers.length &&
            context.state.availableWMSLayers
                .filter((layer) => !layer.isCoverage)
                .filter(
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
                    .filter((layer) => !layer.isCoverage)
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
        {/* кнопочка открывания выбора загруженых слоёв */}
        <FlexBox
            row='center center'
            className={classnames('coverage-layer-selected', {
                'coverage-layer-selected--selected': context.state.openCoverageLayerSelected,
                'coverage-layer-selected--absolute': !isMain,
            })}
        >
            <ReactSVG path={'/assets/images/svg/settings/icon_coverage.svg'} />
        </FlexBox>
        {/* выпадающая менюшка выбора загруженых слоёв */}
        <ScrollArea
            horizontal={false}
            className={classnames(
                'coverage-layer-selected__items-wrap',
                'coverage-layer-selected__items-wrap--scroll',
                {
                    'coverage-layer-selected__items-wrap--absolute': !isMain,
                },
            )}
            style={{
                display: context.state.openCoverageLayerSelected ? 'block' : 'none',
            }}
        >
            {!!context.state.availableWMSLayers &&
            !!context.state.availableWMSLayers.length &&
            context.state.availableWMSLayers
                .filter((layer) => layer.isCoverage)
                .filter(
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
                    .filter((layer) => layer.isCoverage)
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
        {/* кнопочка открывания выбора слоёв */}
        <FlexBox
            row='center center'
            className={classnames('layer-selected', {
                'layer-selected--selected': context.state.openLayerSelected,
                'layer-selected--absolute': !isMain,
            })}
        >
            <ReactSVG path={'/assets/images/svg/settings/round-map-24px.svg'} />
        </FlexBox>
        {/* выпадающая менюшка выбора слоёв */}
        <div
            className={classnames('layer-selected__items-wrap', {
                'layer-selected__items-wrap--absolute': !isMain,
            })}
            style={{
                display: context.state.openLayerSelected ? 'block' : 'none',
            }}
        >
            {!!context.availableLayers &&
                !!context.availableLayers.length &&
                context.availableLayers.map((item, key) => (
                    <div
                        key={key}
                        className={classnames('layer-selected__item', 'body-1', {
                            'layer-selected__item--selected': item.on,
                        })}
                        onClick={() => (item.on ? null : context.selectedLayer(item.value))}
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

export { mapParentActionTemplate };
