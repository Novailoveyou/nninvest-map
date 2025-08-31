import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { globalConfig } from '../../config/globalConfig';
import { TYPE_CATEGORY } from '../../Map/enums/typeCategory';

class IconTypeCategorySelector extends WsReactBaseComponent {
    constructor(params) {
        super(params);

        this.state = {
            typeCategory: null,
        };
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState({ typeCategory: newProps.typeCategory });
    }

    render() {
        return (
            <FlexBox className={classnames('input-block')}>
                <FlexBox className={classnames('input-block__label')}>
                    {this.props.label + (this.props.required ? ' *' : '')}
                </FlexBox>
                <FlexBox
                    className={classnames('icon-type-category-selector__wrapper')}
                    flex={true}
                    rowWrap='start space-between'
                >
                    {Object.values(TYPE_CATEGORY).map((category, index) => (
                        <FlexBox
                            key={index}
                            className={classnames('icon-type-category-selector__icon-item', {
                                'icon-type-category-selector__icon-item--selected':
                                    this.state.typeCategory &&
                                    this.state.typeCategory.value === category.value,
                                'icon-type-category-selector__icon-item--highlight':
                                    ['rgb(255, 255, 255)', '#ffffff'].includes(this.props.color) &&
                                    this.state.typeCategory &&
                                    this.state.typeCategory.value === category.value,
                            })}
                            onClick={() => this.props.onChangeHandler(category)}
                            style={{
                                color:
                                    this.state.typeCategory &&
                                    this.state.typeCategory.value === category.value
                                        ? this.props.color
                                        : globalConfig.defaultIconColor,
                            }}
                        >
                            <ReactSVG path={`/assets/images/svg/${category.icon}.svg`} />
                        </FlexBox>
                    ))}
                </FlexBox>
            </FlexBox>
        );
    }
}

export { IconTypeCategorySelector };
