import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { TemplateService } from '../../../Global/services/templateService';
import SubCategoryCustomFilter from '../subCategoryCustomFilter/subCategoryCustomFilterComponent';
import { ICategoryFilterNN } from './categoryFilterNNComponent';
import {
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
} from 'react-accessible-accordion';
import { CategorySelect } from '../categorySelect/categorySelect';
import classNames from 'classnames';
import { TYPE_OBJECT } from '../../enums/typeObject';

const categoryFilterWithFiltersTemplate = (
    context: ICategoryFilterNN,
    category: any,
    hide: boolean,
) => (
    <AccordionItem
        style={
            hide
                ? {
                      height: '0px',
                      overflow: 'hidden',
                      position: 'absolute',
                      width: '0px',
                      visibility: 'hidden',
                  }
                : {}
        }
        uuid={Date.now()} // TODO у категории нет айдишника
        key={Date.now()} // TODO у категории нет айдишника
        // uuid={category.id}
        // key={category.id}
    >
        <FlexBox
            key={Date.now()} // TODO у категории нет айдишника
            // key={category.id}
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
                    key={category.id}
                    style={{
                        marginTop: '20px',
                    }}
                    className={classNames('category-filter-group', {
                        'category-filter-group--disabled':
                            category.child.every((n: any) => !n.isSelected) &&
                            category.child.some((n: any) => n.objectsCount > 0),
                    })}
                >
                    {category.category &&
                        [TYPE_OBJECT.PROPERTY.value].includes(category.category.value) && (
                            <CategorySelect
                                disabled={
                                    category.child.every((n: any) => !n.isSelected) &&
                                    category.child.some((n: any) => n.objectsCount > 0)
                                }
                                language={[]}
                                key={`${category.id}-category-select`}
                            />
                        )}
                    {category.category &&
                        [TYPE_OBJECT.PROPERTY.value].includes(category.category.value) && (
                            <SubCategoryCustomFilter
                                key={`${category.id}-sub-category`}
                                category={category}
                                getObjectsList={context.props.getObjectsList}
                                disabled={
                                    category.child.every((n: any) => !n.isSelected) &&
                                    category.child.some((n: any) => n.objectsCount > 0)
                                }
                                language={[]}
                            />
                        )}
                    {!!category.child.length &&
                        category.child.map((child: any) => (
                            <FlexBox
                                key={Date.now()} // TODO у чилдов в ответе нет айдишников они андефаинд
                                row='start center'
                                className={classnames('category-filter-panel-nn__child-wrap', {
                                    'category-filter-panel-nn__child-wrap--not-selected':
                                        !child.isSelected,
                                })}
                                onClick={() => {
                                    if (child.objectsCount) {
                                        context.toggleSelectItem(child);
                                    }
                                }}
                            >
                                <FlexBox
                                    shrink='0'
                                    row='center center'
                                    className={classnames(
                                        'category-filter-panel-nn__category-icon-wrap',
                                        {
                                            'category-filter-panel-nn__category-icon-wrap--not-selected':
                                                !child.isSelected,
                                        },
                                    )}
                                >
                                    <ReactSVG
                                        {...context.getIconStyle({
                                            color: child.color,
                                            type: child.type.value,
                                            isActive: child.isSelected,
                                        })}
                                        className={classnames(
                                            'category-filter-panel-nn__category-icon',
                                            {
                                                'category-filter-panel-nn__category-icon--not-selected':
                                                    !child.isSelected,
                                            },
                                            // {
                                            //     'category-filter-panel-nn__category-icon': child.isSelected && child.type.value !== 'CATEGORY_47' && child.type.value !== 'CATEGORY_57' && child.type.value !== 'CATEGORY_83',
                                            //     'category-filter-panel-nn__category-icon--not-selected': !child.isSelected && child.type.value !== 'CATEGORY_47' && child.type.value !== 'CATEGORY_57' && child.type.value !== 'CATEGORY_83',
                                            //     'category-filter-panel-nn__category-icon-47': child.isSelected && child.type.value === 'CATEGORY_47' && child.type.value !== 'CATEGORY_57' && child.type.value !== 'CATEGORY_83',
                                            //     'category-filter-panel-nn__category-icon-47--not-selected': !child.isSelected && child.type.value === 'CATEGORY_47' && child.type.value !== 'CATEGORY_57' && child.type.value !== 'CATEGORY_83',
                                            //     'category-filter-panel-nn__category-icon-57-83': child.isSelected && child.type.value !== 'CATEGORY_47' && (child.type.value === 'CATEGORY_57' || child.type.value === 'CATEGORY_83'),
                                            //     'category-filter-panel-nn__category-icon-57-83--not-selected': !child.isSelected && child.type.value !== 'CATEGORY_47' && (child.type.value === 'CATEGORY_57' || child.type.value === 'CATEGORY_83'),
                                            // },
                                        )}
                                        path={`/assets/images/svg/Icon_${child.type.value}.svg`}
                                    />
                                </FlexBox>
                                <FlexBox
                                    flex={true}
                                    className={classnames(
                                        'body-2',
                                        'category-filter-panel-nn__child-title',
                                        {
                                            'category-filter-panel-nn__child-title--not-selected':
                                                !child.isSelected,
                                        },
                                    )}
                                    dataTemplate={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        child.name,
                                        context.props.language.languages,
                                    )}
                                </FlexBox>
                                <FlexBox
                                    shrink='0'
                                    className={classnames(
                                        'body-2',
                                        'category-filter-panel-nn__child-count',
                                    )}
                                    dataTemplate={TemplateService.getTemplateAttribute()}
                                >
                                    {child.objectsCount}
                                </FlexBox>
                            </FlexBox>
                        ))}
                </div>
            </AccordionItemPanel>
        </FlexBox>
    </AccordionItem>
);

export { categoryFilterWithFiltersTemplate };
