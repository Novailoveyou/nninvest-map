import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../../Global/services/languageService';
import { IViewMode } from '../../viewModeComponent';

const viewModeTemplate = (context: IViewMode) => {
    return (
        <FlexBox row={'ctr'} className={classnames('view-mode', 'top-action-panel__action-button')}>
            <div ref={(node: HTMLDivElement | null) => (context.menuRef = node)}>
                <FlexBox
                    row={'ctr'}
                    className={classnames('view-mode', 'top-action-panel__action-button')}
                >
                    <button
                        className={classnames('view-mode__toggle-trigger', {
                            'view-mode__selected': context.state.isShow,
                        })}
                        onClick={() => context.toggleIsShow()}
                        data-tooltip-id='top-panel-tooltip'
                        data-tooltip-content={LanguageService.getItemBySelectLanguage(
                            LanguageService.LANGUAGES_ITEMS.SELECT_MAP,
                        )}
                    >
                        <FlexBox
                            node={'figure'}
                            row={'ctr'}
                            className={classnames('view-mode__toggle-trigger-icon-wrapper')}
                        >
                            <ReactSVG
                                svgClassName={'view-mode__toggle-trigger-icon'}
                                path={'/assets/images/svg/settings/round-map-24px.svg'}
                            />
                        </FlexBox>
                    </button>
                    {context.state.isShow &&
                        !!context.props.availableLayers &&
                        !!context.props.availableLayers.length && (
                            <ul className={classnames('view-mode__list')}>
                                {context.props.availableLayers.map((layer: any, key: number) => {
                                    return (
                                        <FlexBox
                                            key={key}
                                            node={'li'}
                                            row={'start ctr'}
                                            className={classnames('view-mode__list-item', {
                                                'view-mode__list-item--selected': !!layer.on,
                                            })}
                                            onClick={() => {
                                                if (layer.on) {
                                                    return null;
                                                }

                                                context.props.onSelectMode(layer.value);

                                                return;
                                            }}
                                        >
                                            <FlexBox
                                                node={'figure'}
                                                row={'ctr'}
                                                className={classnames(
                                                    'view-mode__list-item-icon-wrapper',
                                                )}
                                            >
                                                <ReactSVG
                                                    svgClassName={'view-mode__list-item-icon'}
                                                    path={`/assets/images/svg/settings/${layer.icon}`}
                                                />
                                            </FlexBox>
                                            <span
                                                className={classnames(
                                                    'view-mode__list-item-name',
                                                    'body-4-accent',
                                                )}
                                            >
                                                {LanguageService.getItemBySelectLanguage(layer)}
                                            </span>
                                        </FlexBox>
                                    );
                                })}
                                <FlexBox
                                    node={'li'}
                                    row={'start ctr'}
                                    className={classnames('view-mode__list-item', {
                                        'view-mode__list-item--selected': context.props.regionOn,
                                    })}
                                    onClick={() => {
                                        context.props.toggleRegion();
                                    }}
                                >
                                    <FlexBox
                                        node={'figure'}
                                        row={'ctr'}
                                        className={classnames('view-mode__list-item-icon-wrapper')}
                                    >
                                        <ReactSVG
                                            svgClassName={'view-mode__list-item-icon'}
                                            path={'/assets/images/svg/settings/nn.svg'}
                                        />
                                    </FlexBox>
                                    <span
                                        className={classnames(
                                            'view-mode__list-item-name',
                                            'body-4-accent',
                                        )}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.DISTRICTS,
                                        )}
                                    </span>
                                </FlexBox>
                            </ul>
                        )}
                </FlexBox>
            </div>
        </FlexBox>
    );
};

export default viewModeTemplate;
