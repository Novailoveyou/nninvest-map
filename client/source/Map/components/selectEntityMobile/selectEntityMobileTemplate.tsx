import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { ISelectEntityMobile } from './selectEntityMobileComponent';

const selectEntityMobileTemplate = (context: ISelectEntityMobile) => (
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
            <FlexBox className={classnames('base-scroll', 'select-mobile__item-wrap')}>
                {!!context.props.items && !!context.props.items.length ? (
                    context.props.items.map((item, key) => (
                        <FlexBox
                            key={key}
                            row='start center'
                            onClick={() => item.onClick()}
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
                    ))
                ) : (
                    <FlexBox row='start center' className={classnames('select-mobile__item')}>
                        {!context.props.withoutCheckWrap && (
                            <FlexBox
                                shrink='0'
                                className={classnames('select-mobile__check-wrap')}
                            ></FlexBox>
                        )}
                        <FlexBox
                            className={classnames(
                                'text-overflow',
                                'select-mobile__item-text',
                                'body-3--disable',
                            )}
                        >
                            {context.props.empty}
                        </FlexBox>
                    </FlexBox>
                )}
            </FlexBox>
        </FlexBox>
    </>
);

export { selectEntityMobileTemplate };
