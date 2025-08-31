import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { MapService } from '../../service/mapService';

export class MapCategoryFilterElement extends WsReactBaseComponent {
    constructor(params) {
        super(params);

        this.state = {
            category: null,
        };
    }

    UNSAFE_componentWillMount() {
        this.setState({ category: this.props.category });
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState({ category: newProps.category });
    }

    componentDidUpdate() {
        if (this.props.leftView) {
            MapService.initLeftViewFilter();
        }
    }

    /**
     * Хэндлер события выбора элемента
     */
    openAndSelect() {
        if (this.state.category.isSelected) {
            return this.props.onSelect(this.state.category);
        }
        this.props.onOpenAndSelect(this.state.category);
    }

    /**
     * Хэндлер события скрытия / показа элемента
     */
    onToggleExpand() {
        this.props.onToggle(this.state.category);
    }

    /**
     * В этой категории есть выбраные дочерние категории
     * @param {*} item
     */
    hasSelectedChild(item = this.state.category) {
        if (!item.child.length) {
            return false;
        }
        return item.child.some((child) => child.isSelected || this.hasSelectedChild(child));
    }

    render() {
        let styleCategoryItem = {};
        if (this.state.category.isOpen && this.props.isParent && !this.props.leftView) {
            styleCategoryItem.borderRight = '3px solid ' + this.props.root.color;
        }
        if (this.props.leftView) {
            styleCategoryItem.justifyContent = 'center';
        }
        return (
            <div>
                {!!this.state.category && (
                    <FlexBox
                        row='start center'
                        className={classnames('categories-filter-item__category-item', {
                            'categories-filter-item__category-item--selected':
                                this.state.category.isSelected,
                            'categories-filter-item__category-item--parent': this.props.isParent,
                            'categories-filter-item__category-item--max': this.props.leftView,
                            'body-2': this.props.isParent,
                            'body-1': !this.props.isParent,
                        })}
                        style={styleCategoryItem}
                    >
                        <div
                            className={classnames('categories-filter-item__category-icon-wrapper', {
                                'categories-filter-item__category-icon-wrapper--max':
                                    this.props.leftView,
                            })}
                            onClick={() => this.openAndSelect()}
                        >
                            {this.state.category && this.state.category.type && (
                                <ReactSVG
                                    className={classnames(
                                        'categories-filter-item__category-icon',
                                        {
                                            'categories-filter-item__category-icon--selected':
                                                this.state.category.isSelected,
                                        },
                                        {
                                            'categories-filter-item__category-icon--selected-child':
                                                !this.state.category.isSelected &&
                                                this.hasSelectedChild() &&
                                                !!this.state.category.child.length &&
                                                ((!this.state.category.parentId &&
                                                    this.props.leftView) ||
                                                    !this.props.leftView),
                                        },
                                        {
                                            'categories-filter-item__category-icon--unselected':
                                                !this.state.category.isSelected &&
                                                !this.hasSelectedChild() &&
                                                ((!this.state.category.parentId &&
                                                    this.props.leftView) ||
                                                    !this.props.leftView),
                                        },
                                    )}
                                    path={`/assets/images/svg/Icon_${this.state.category.type.value}.svg`}
                                    svgStyle={{
                                        fill: this.props.root.color + ' !important',
                                    }}
                                />
                            )}
                        </div>
                        {!this.props.leftView && (
                            <div
                                className='categories-filter-item__category-name text-overflow'
                                onClick={() => this.openAndSelect()}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    this.state.category.name,
                                    this.props.language.languages,
                                )}
                            </div>
                        )}
                        {!this.props.leftView && !!this.state.category.child.length && (
                            <FlexBox
                                row='center center'
                                className={classnames('categories-filter-item__expand-wrap', {})}
                            >
                                {this.state.category.isOpen ? (
                                    <i
                                        className='material-icons'
                                        onClick={() => this.onToggleExpand()}
                                    >
                                        keyboard_arrow_up
                                    </i>
                                ) : (
                                    <i
                                        className='material-icons'
                                        onClick={() => this.onToggleExpand()}
                                    >
                                        keyboard_arrow_down
                                    </i>
                                )}
                            </FlexBox>
                        )}
                        {!this.props.leftView && (
                            <FlexBox
                                row='center center'
                                className={classnames('categories-filter-item__objects-count')}
                            >
                                <span
                                    className={classnames(
                                        'categories-filter-item__objects-count-text',
                                        'body-1',
                                    )}
                                >
                                    {this.state.category.objectsCount}
                                </span>
                            </FlexBox>
                        )}
                        {!!this.props.leftView && (
                            <div className={classnames('categories-filter-item__hover-child-wrap')}>
                                <div
                                    className={classnames(
                                        'categories-filter-item__hover-child-title',
                                        'body-2',
                                    )}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        this.state.category.name,
                                        this.props.language.languages,
                                    )}
                                </div>
                                {!!this.state.category.child.length &&
                                    this.state.category.child.map((child) => (
                                        <MapCategoryFilterElement
                                            key={child.id}
                                            category={child}
                                            isParent={false}
                                            leftView={false}
                                            root={this.props.root}
                                            language={this.props.language}
                                            onSelect={this.props.onSelect.bind(this)}
                                            onOpenAndSelect={this.props.onOpenAndSelect.bind(this)}
                                            onToggle={this.props.onToggle.bind(this)}
                                        />
                                    ))}
                            </div>
                        )}
                    </FlexBox>
                )}
                {!this.props.leftView &&
                this.state.category &&
                this.state.category.isOpen &&
                this.state.category.child.length ? (
                    <div
                        className='categories-filter-item__child-wrap'
                        style={
                            this.state.category.isOpen && this.props.isParent
                                ? {
                                      borderRight: '3px solid ' + this.props.root.color,
                                  }
                                : {}
                        }
                    >
                        {this.state.category.child.map((child) => (
                            <MapCategoryFilterElement
                                key={child.id}
                                category={child}
                                isParent={false}
                                leftView={this.props.leftView}
                                root={this.props.root}
                                language={this.props.language}
                                onSelect={this.props.onSelect.bind(this)}
                                onOpenAndSelect={this.props.onOpenAndSelect.bind(this)}
                                onToggle={this.props.onToggle.bind(this)}
                            />
                        ))}
                    </div>
                ) : null}
            </div>
        );
    }
}
