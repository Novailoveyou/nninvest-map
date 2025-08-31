import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { ICategoryFilterNN } from './categoryFilterNNComponent';
import {
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
} from 'react-accessible-accordion';
import classNames from 'classnames';
import { TYPE_OBJECT } from '../../enums/typeObject';

const categoryFilterWithLinksTemplate = (context: ICategoryFilterNN, category: any) => (
    <AccordionItem uuid={category.id} key={category.id}>
        <FlexBox
            key={category.id}
            className={classnames('category-filter-panel-nn__category-parent-wrap', {
                'category-filter-panel-nn__category-parent-wrap--not-selected':
                    !category.isSelected,
            })}
        >
            <AccordionItemHeading>
                <AccordionItemButton
                    className={classnames('category-filter-panel-nn__accordion-item')}
                >
                    <FlexBox
                        row='space-between center'
                        className={classnames('category-filter-panel-nn__category-parent-header')}
                    >
                        <FlexBox
                            shrink='0'
                            row='center center'
                            className={classnames('category-filter-panel-nn__category-icon-wrap', {
                                'category-filter-panel-nn__category-icon-wrap--not-selected':
                                    !category.isSelected,
                            })}
                            onClick={(e: any) => {
                                e.stopPropagation();
                                if (category.objectsCount) {
                                    context.toggleSelectItem(category);
                                }
                            }}
                        >
                            <ReactSVG
                                {...context.getIconStyle({
                                    color: category.color,
                                    type: category.type,
                                    isActive: category.isSelected,
                                })}
                                path={`/assets/images/svg/Icon_${category.type.value}.svg`}
                                className={classnames('category-filter-panel-nn__category-icon', {
                                    'category-filter-panel-nn__category-icon--not-selected':
                                        !category.isSelected,
                                })}
                            />
                        </FlexBox>
                        <div
                            className={classnames(
                                'subheader-1--label',
                                'category-filter-panel-nn__category-parent-title',
                                {
                                    'category-filter-panel-nn__category-parent-title--not-selected':
                                        !category.isSelected,
                                },
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                category.name,
                                context.props.language.languages,
                            )}
                        </div>
                        <FlexBox shrink='0' className={classnames('subheader-1', 'text-overflow')}>
                            {context.countObjectsToShow(category.id)}
                        </FlexBox>
                    </FlexBox>
                </AccordionItemButton>
            </AccordionItemHeading>
            <AccordionItemPanel>
                <div
                    style={{
                        marginTop: '15px',
                    }}
                    className={classNames('category-filter-group', 'category-href-group', {
                        'category-filter-group--disabled': !category.isSelected,
                    })}
                >
                    {context.props.mapObjectsList
                        .filter(
                            (item) =>
                                item.show &&
                                [
                                    TYPE_OBJECT.TASED.value,
                                    TYPE_OBJECT.SEZ.value,
                                    TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                                    TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                                ].includes(category.category.value) &&
                                item.item.category.parentId === category.id,
                        )
                        .map((item) => (
                            <div
                                key={item.item.id}
                                onClick={() => {
                                    if (category.isSelected) {
                                        const event = new CustomEvent('select-object', {
                                            detail: item,
                                        });
                                        document.dispatchEvent(event);
                                    }
                                }}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    item.item.title,
                                    context.props.language.languages,
                                )}
                            </div>
                        ))}
                </div>
            </AccordionItemPanel>
        </FlexBox>
    </AccordionItem>
);

export { categoryFilterWithLinksTemplate };
