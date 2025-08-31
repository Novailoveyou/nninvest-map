import React from 'react';
import ReactSVG from 'react-svg';
import classnames from 'classnames';
import { FlexBox } from 'ws-react-flex-layout';
import { ISelectEntityMobile } from './selectEntityMobileComponent';
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
} from 'react-accessible-accordion';
import { layerGroupOrderConfig } from '../filterPanelNN/layerGroupOrderConfig';

const SelectEntityMobileAccordionTemplate = (context: ISelectEntityMobile) => (
    <>
        <div
            className={classnames('select-mobile__back')}
            onClick={() => context.props.closeModal()}
        />
        <FlexBox column='start stretch' className={classnames('select-mobile')}>
            <FlexBox row='start center' className={classnames('select-mobile__head')}>
                <FlexBox
                    flex
                    className={classnames(
                        'subheader-2--secondary',
                        'text-overflow',
                        'select-mobile__head-text',
                    )}
                >
                    {context.props.title}
                </FlexBox>
                <ReactSVG
                    className={classnames('select-mobile__close-icon')}
                    path={'/assets/images/svg/ic_clear_black_18px.svg'}
                    onClick={() => context.props.closeModal()}
                />
            </FlexBox>
            <Accordion
                id='accordion-select'
                allowZeroExpanded
                className={classnames('select-mobile__item-wrap', 'base-scroll')}
            >
                {!!context.props.items && !!context.props.items.length ? (
                    context.props.items.map((item, key) =>
                        Array.isArray(item) ? (
                            <AccordionItem uuid={item[0]} key={item[0]}>
                                <AccordionItemHeading>
                                    <AccordionItemButton>
                                        <FlexBox
                                            row='start center'
                                            className={classnames('select-mobile__item')}
                                        >
                                            {!context.props.withoutCheckWrap && (
                                                <FlexBox
                                                    shrink='0'
                                                    className={classnames(
                                                        'select-mobile__check-wrap',
                                                    )}
                                                >
                                                    {!!item[1].some((n) => n.isSelect()) && (
                                                        <ReactSVG
                                                            className={classnames(
                                                                'select-mobile__check-icon',
                                                            )}
                                                            path={'/assets/images/svg/Approved.svg'}
                                                        />
                                                    )}
                                                </FlexBox>
                                            )}
                                            {!!layerGroupOrderConfig()[item[0]] &&
                                                !!layerGroupOrderConfig()[item[0]].icon && (
                                                    <FlexBox
                                                        shrink='0'
                                                        className={classnames(
                                                            'select-mobile__icon-wrap',
                                                        )}
                                                    >
                                                        <ReactSVG
                                                            className={classnames({
                                                                'select-mobile__icon': true,
                                                                'select-mobile__icon-selected':
                                                                    !!item[1].some((n) =>
                                                                        n.isSelect(),
                                                                    ),
                                                            })}
                                                            path={`/assets/images/layers/${
                                                                layerGroupOrderConfig()[item[0]]
                                                                    .icon
                                                            }`}
                                                        />
                                                    </FlexBox>
                                                )}
                                            <FlexBox
                                                className={classnames(
                                                    'select-mobile__item-text',
                                                    'body-3--disable',
                                                    {
                                                        'select-mobile__item-text--selected':
                                                            !!item[1].some((n) => n.isSelect()),
                                                    },
                                                )}
                                            >
                                                {item[0]}
                                            </FlexBox>
                                        </FlexBox>
                                    </AccordionItemButton>
                                </AccordionItemHeading>
                                <AccordionItemPanel>
                                    <FlexBox
                                        className={classnames(
                                            'base-scroll',
                                            'select-mobile__item-wrap',
                                        )}
                                    >
                                        {!!item[1] &&
                                            !!item[1].length &&
                                            item[1].map(
                                                (subgroup: {
                                                    title: React.ReactNode;
                                                    onClick: () => void;
                                                    isSelect: { (): void; (): void; (): void };
                                                    icon: any;
                                                }) => (
                                                    <FlexBox
                                                        // key={subgroup.title}
                                                        row='start center'
                                                        onClick={() => subgroup.onClick()}
                                                        className={classnames(
                                                            'select-mobile__item',
                                                        )}
                                                    >
                                                        {!context.props.withoutCheckWrap && (
                                                            <FlexBox
                                                                shrink='0'
                                                                className={classnames(
                                                                    'select-mobile__check-wrap',
                                                                )}
                                                            >
                                                                {!!subgroup.isSelect() && (
                                                                    <ReactSVG
                                                                        className={classnames(
                                                                            'select-mobile__check-icon',
                                                                        )}
                                                                        path={
                                                                            '/assets/images/svg/Approved.svg'
                                                                        }
                                                                    />
                                                                )}
                                                            </FlexBox>
                                                        )}
                                                        {subgroup.icon && (
                                                            <FlexBox
                                                                shrink='0'
                                                                className={classnames(
                                                                    'select-mobile__icon-wrap',
                                                                )}
                                                            >
                                                                <ReactSVG
                                                                    className={classnames({
                                                                        'select-mobile__icon': true,
                                                                        'select-mobile__icon-selected':
                                                                            !!subgroup.isSelect(),
                                                                    })}
                                                                    path={`/assets/images/layers/${subgroup.icon}`}
                                                                />
                                                            </FlexBox>
                                                        )}
                                                        <FlexBox
                                                            className={classnames(
                                                                'select-mobile__item-text',
                                                                'body-3--disable',
                                                                {
                                                                    'select-mobile__item-text--selected':
                                                                        !!subgroup.isSelect(),
                                                                },
                                                            )}
                                                        >
                                                            {subgroup.title}
                                                        </FlexBox>
                                                    </FlexBox>
                                                ),
                                            )}
                                    </FlexBox>
                                </AccordionItemPanel>
                            </AccordionItem>
                        ) : (
                            <FlexBox
                                key={item.title}
                                row='start center'
                                className={classnames('select-mobile__item')}
                            >
                                {!context.props.withoutCheckWrap && (
                                    <FlexBox
                                        shrink='0'
                                        className={classnames('select-mobile__check-wrap')}
                                    >
                                        {!!item.isSelect() && (
                                            <ReactSVG
                                                className={classnames('select-mobile__check-icon')}
                                                path={'/assets/images/svg/Approved.svg'}
                                            />
                                        )}
                                    </FlexBox>
                                )}
                                {item.icon && (
                                    <FlexBox
                                        shrink='0'
                                        className={classnames('select-mobile__icon-wrap')}
                                    >
                                        <ReactSVG
                                            className={classnames({
                                                'select-mobile__icon': true,
                                                'select-mobile__icon-selected': !!item.isSelect(),
                                            })}
                                            path={`/assets/images/layers/${item.icon}`}
                                        />
                                    </FlexBox>
                                )}
                                <FlexBox
                                    className={classnames(
                                        'select-mobile__item-text',
                                        'body-3--disable',
                                        {
                                            'select-mobile__item-text--selected': !!item.isSelect(),
                                        },
                                    )}
                                >
                                    {item.title}
                                </FlexBox>
                            </FlexBox>
                        ),
                    )
                ) : (
                    <FlexBox row='start center' className={classnames('select-mobile__item')}>
                        {!context.props.withoutCheckWrap && (
                            <FlexBox
                                shrink='0'
                                className={classnames('select-mobile__check-wrap')}
                            ></FlexBox>
                        )}
                        <FlexBox
                            className={classnames('select-mobile__item-text', 'body-3--disable')}
                        >
                            {context.props.empty}
                        </FlexBox>
                    </FlexBox>
                )}
            </Accordion>
        </FlexBox>
    </>
);

export { SelectEntityMobileAccordionTemplate };
