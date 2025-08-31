import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../../Global/services/languageService';
import { ILayerSelect } from '../../layerSelectComponent';
import { layerGroupOrderConfig } from '../../../filterPanelNN/layerGroupOrderConfig';

const layerSelectTemplate = (context: ILayerSelect) => {
    return (
        <FlexBox
            row={'ctr'}
            className={classnames('layer-select', 'top-action-panel__action-button')}
        >
            <div ref={(node: HTMLDivElement | null) => (context.menuRef = node)}>
                <FlexBox
                    row={'ctr'}
                    className={classnames('layer-select', 'top-action-panel__action-button')}
                >
                    <button
                        className={classnames('layer-select__toggle-trigger', {
                            'layer-select__selected': context.state.isShow,
                        })}
                        onClick={() => context.toggleIsShow()}
                        data-tooltip-id='top-panel-tooltip'
                        data-tooltip-content={LanguageService.getItemBySelectLanguage(
                            context.props.isCoverageList
                                ? LanguageService.LANGUAGES_ITEMS.COVERAGE_AREA
                                : LanguageService.LANGUAGES_ITEMS.ADDICTIONAL_LAYERS,
                        )}
                    >
                        <FlexBox
                            node={'figure'}
                            row={'ctr'}
                            className={classnames('layer-select__toggle-trigger-icon-wrapper')}
                        >
                            <ReactSVG
                                svgClassName={'layer-select__toggle-trigger-icon'}
                                path={
                                    context.props.isCoverageList
                                        ? '/assets/images/svg/settings/icon_coverage.svg'
                                        : '/assets/images/svg/settings/icon_Layer_24px.svg'
                                }
                            />
                        </FlexBox>
                    </button>
                    {!!context.state.isShow && !!context.layers && !!context.layers.length && (
                        // context.props.isCoverageList ? (
                        <ul
                            className={classnames(
                                'layer-select__list',
                                'layer-select__list--is-coverage',
                            )}
                        >
                            {context.layers.map((layer: any, key: number) =>
                                Array.isArray(layer) ? (
                                    <FlexBox
                                        key={key}
                                        node={'li'}
                                        row={'start ctr'}
                                        style={
                                            context.props.isCoverageList
                                                ? { minWidth: '180px' }
                                                : {}
                                        }
                                        className={classnames('layer-select__list-item', {
                                            'layer-select__list-item--selected': !!layer[1].some(
                                                (n) => n.on,
                                            ),
                                        })}
                                        // onClick={() => { context.props.onLayerSelect(layer); context.toggleIsShow() }}
                                    >
                                        {!!layerGroupOrderConfig()[layer[0]] &&
                                            !!layerGroupOrderConfig()[layer[0]].icon && (
                                                <FlexBox
                                                    node={'figure'}
                                                    row={'ctr'}
                                                    className={classnames(
                                                        'layer-select__list-item-icon-wrapper',
                                                    )}
                                                >
                                                    <ReactSVG
                                                        svgClassName={
                                                            'layer-select__list-item-icon'
                                                        }
                                                        path={`/assets/images/layers/${
                                                            layerGroupOrderConfig()[layer[0]]
                                                                .icon || 'default.svg'
                                                        }`}
                                                    />
                                                </FlexBox>
                                            )}
                                        <span
                                            className={classnames(
                                                'layer-select__list-item-name',
                                                'body-4-accent',
                                            )}
                                        >
                                            {layer[0]}
                                        </span>
                                        <ul
                                            className={classnames(
                                                'layer-select__list',
                                                'layer-select__list--nested',
                                            )}
                                        >
                                            {layer[1].map((child: any, key: number) => (
                                                <FlexBox
                                                    key={key}
                                                    node={'li'}
                                                    row={'start ctr'}
                                                    style={
                                                        context.props.isCoverageList
                                                            ? { minWidth: '180px' }
                                                            : {}
                                                    }
                                                    className={classnames(
                                                        'layer-select__list-item',
                                                        {
                                                            'layer-select__list-item--selected':
                                                                !!child.on,
                                                            'layer-select__list-item--nested': true,
                                                        },
                                                    )}
                                                    onClick={() => {
                                                        context.props.onLayerSelect(child);
                                                    }}
                                                >
                                                    {!!child.icon && (
                                                        <FlexBox
                                                            node={'figure'}
                                                            row={'ctr'}
                                                            className={classnames(
                                                                'layer-select__list-item-icon-wrapper',
                                                            )}
                                                        >
                                                            <ReactSVG
                                                                svgClassName={
                                                                    'layer-select__list-item-icon--nested'
                                                                }
                                                                path={`/assets/images/layers/${
                                                                    child.icon || 'default.svg'
                                                                }`}
                                                            />
                                                        </FlexBox>
                                                    )}
                                                    <span
                                                        className={classnames(
                                                            'layer-select__list-item-name--nested',
                                                            'body-4-accent',
                                                        )}
                                                    >
                                                        {LanguageService.getItemBySelectLanguage(
                                                            child.item.title,
                                                        )}
                                                    </span>
                                                </FlexBox>
                                            ))}
                                        </ul>
                                    </FlexBox>
                                ) : (
                                    <FlexBox
                                        key={key}
                                        node={'li'}
                                        row={'start ctr'}
                                        className={classnames('layer-select__list-item', {
                                            'layer-select__list-item--selected': !!layer.on,
                                        })}
                                        onClick={() => {
                                            context.props.onLayerSelect(layer);
                                        }}
                                    >
                                        <FlexBox
                                            node={'figure'}
                                            row={'ctr'}
                                            className={classnames(
                                                'layer-select__list-item-icon-wrapper',
                                            )}
                                        >
                                            <ReactSVG
                                                svgClassName={'layer-select__list-item-icon'}
                                                path={`/assets/images/layers/${
                                                    layer.icon || 'default.svg'
                                                }`}
                                            />
                                        </FlexBox>
                                        <span
                                            className={classnames(
                                                'layer-select__list-item-name',
                                                'body-4-accent',
                                            )}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                layer.item.title,
                                            )}
                                        </span>
                                    </FlexBox>
                                ),
                            ) || (
                                <li
                                    className={classnames(
                                        'layer-select__list-item',
                                        'body-4-accent',
                                    )}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.LAYERS_EMPTY,
                                    )}
                                </li>
                            )}
                        </ul>
                    )}
                </FlexBox>
            </div>
        </FlexBox>
    );
};

export default layerSelectTemplate;
