import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { ICategoryFilterNN } from './categoryFilterNNComponent';
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
} from 'react-accessible-accordion';
// import { MunicipalAreaSelect } from '../municipalAreaSelect/municipalAreaSelect';
import classNames from 'classnames';
import { categoryFilterWithLinksTemplate } from './categoryFilterWithLinksTemplate';
import { categoryFilterWithFiltersTemplate } from './categoryFilterWithFiltersTemplate';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import { initDisabledTypes } from 'source/Map/templates/municipalAreaCenters';
import classnames from 'classnames';
import { MunicipalAreaSelect } from '../municipalAreaSelect/municipalAreaSelect';

// @ts-ignore
const categoryFilterNNTemplate = (context: ICategoryFilterNN) => (
    <FlexBox className={classnames('category-filter-panel-nn')}>
        <FlexBox className={classnames('category-filter-panel-nn__header')} row='start center'>
            <FlexBox
                row='center center'
                className={classnames('action-1')}
                onClick={context.props.resetFilters}
            >
                {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.CLEAR_ALL)}
            </FlexBox>
            <FlexBox flex />
            <FlexBox
                row='center center'
                className={classnames('category-filter-panel-nn__header-apply', 'action-2')}
                onClick={context.props.closeCallback}
            >
                {LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.APPLY_FILTER,
                )}
            </FlexBox>
        </FlexBox>
        {/*TODO разобраться с параметрами*/}
        <MunicipalAreaSelect
            language={[
                {
                    clients: [''],
                    publicName: '',
                    default: false,
                    name: '',
                    value: '',
                },
            ]}
        />
        <FlexBox className={classnames('category-filter-panel-nn__items')}>
            <div>
                {/*{console.log(1111111, context.state.categories)}*/}
                <Accordion
                    id={`accordion ${Date.now()}`}
                    preExpanded={context.props.preExpandedCategories}
                    className={classnames(
                        'category-filter-panel-nn__category-accordion',
                        'base-scroll',
                    )}
                    allowZeroExpanded={true}
                >
                    {context.state.categories
                        .sort((a, b) =>
                            a.category && b.category
                                ? context.state.direction[a.category.value] -
                                  context.state.direction[b.category.value]
                                : 0,
                        )
                        .filter((n) => {
                            // Инвестиционные площадки нужно рендерить всегда. Это важно
                            if (n.category && n.category.value === TYPE_OBJECT.PROPERTY.value) {
                                return true;
                            }
                            if (n.category && initDisabledTypes.includes(n.category.value)) {
                                return false;
                            }
                            // Рендерим линейные категории, которые показываются через слои (поле layer) или наоборот (т.е. не Полезные ископаемые)
                            if (context.isLayerView()) {
                                return (
                                    n.category &&
                                    context.state.linearCategories.includes(n.category.value)
                                );
                            } else {
                                return (
                                    !n.category ||
                                    !context.state.linearCategories.includes(n.category.value)
                                );
                            }
                        })
                        .map((category: any) => {
                            const isProperty =
                                category.category &&
                                category.category.value === TYPE_OBJECT.PROPERTY.value;
                            if (category.category && (category.child.length > 1 || isProperty)) {
                                return categoryFilterWithFiltersTemplate(
                                    context,
                                    category,
                                    context.isLayerView() && isProperty,
                                );
                            } else {
                                return categoryFilterWithLinksTemplate(context, category);
                            }
                        })}
                    <AccordionItem uuid={'tariff'} key={'tariff'}>
                        <FlexBox
                            className={classnames('category-filter-panel-nn__category-parent-wrap')}
                        >
                            <AccordionItemHeading>
                                <AccordionItemButton
                                    className={classnames(
                                        'category-filter-panel-nn__accordion-item',
                                    )}
                                >
                                    <FlexBox
                                        row='space-between center'
                                        className={classnames(
                                            'category-filter-panel-nn__category-parent-header',
                                        )}
                                    >
                                        <FlexBox
                                            shrink='0'
                                            row='center center'
                                            className={classnames(
                                                'category-filter-panel-nn__category-icon-wrap',
                                            )}
                                        >
                                            <ReactSVG
                                                {...context.getIconStyle({
                                                    color: '#27FF00',
                                                    type: 'CATEGORY_54',
                                                    isActive: true,
                                                })}
                                                path={'/assets/images/svg/Icon_CATEGORY_54.svg'}
                                                className={classnames(
                                                    'category-filter-panel-nn__category-icon',
                                                )}
                                            />
                                        </FlexBox>
                                        <div
                                            className={classnames(
                                                'subheader-1--label',
                                                'category-filter-panel-nn__category-parent-title',
                                            )}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                LanguageService.LANGUAGES_ITEMS.TARIFF,
                                            )}
                                        </div>
                                    </FlexBox>
                                </AccordionItemButton>
                            </AccordionItemHeading>
                            <AccordionItemPanel>
                                <div
                                    style={{
                                        marginTop: '15px',
                                    }}
                                    className={classNames(
                                        'category-filter-group',
                                        'category-href-group',
                                    )}
                                >
                                    {context.state.staticTariff.map((item) => (
                                        <div key={item.id}>
                                            {/*TODO href должен подставляться в зависимости от языка */}
                                            <a
                                                href={item.href.RUSSIAN}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                {LanguageService.getItemBySelectLanguage(
                                                    item.title,
                                                    context.props.language.languages,
                                                )}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </AccordionItemPanel>
                        </FlexBox>
                    </AccordionItem>
                    <AccordionItem uuid={'support'} key={'support'}>
                        <FlexBox
                            className={classnames('category-filter-panel-nn__category-parent-wrap')}
                        >
                            <AccordionItemHeading>
                                <AccordionItemButton
                                    className={classnames(
                                        'category-filter-panel-nn__accordion-item',
                                    )}
                                >
                                    <FlexBox
                                        row='space-between center'
                                        className={classnames(
                                            'category-filter-panel-nn__category-parent-header',
                                        )}
                                    >
                                        <FlexBox
                                            shrink='0'
                                            row='center center'
                                            className={classnames(
                                                'category-filter-panel-nn__category-icon-wrap',
                                            )}
                                        >
                                            <ReactSVG
                                                {...context.getIconStyle({
                                                    color: '#50E3C2',
                                                    type: 'CATEGORY_15',
                                                    isActive: true,
                                                })}
                                                path={'/assets/images/svg/Icon_CATEGORY_15.svg'}
                                                className={classnames(
                                                    'category-filter-panel-nn__category-icon',
                                                )}
                                            />
                                        </FlexBox>
                                        <div
                                            className={classnames(
                                                'subheader-1--label',
                                                'category-filter-panel-nn__category-parent-title',
                                            )}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                LanguageService.LANGUAGES_ITEMS.SUPPORT_MEASURES,
                                            )}
                                        </div>
                                    </FlexBox>
                                </AccordionItemButton>
                            </AccordionItemHeading>
                            <AccordionItemPanel>
                                <div
                                    style={{
                                        marginTop: '15px',
                                    }}
                                    className={classNames(
                                        'category-filter-group',
                                        'category-href-group',
                                    )}
                                >
                                    {context.state.staticGroup.map((item) => (
                                        <div key={item.id}>
                                            <a
                                                href={LanguageService.getItemBySelectLanguage(
                                                    item.href,
                                                    context.props.language.languages,
                                                )}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                {LanguageService.getItemBySelectLanguage(
                                                    item.title,
                                                    context.props.language.languages,
                                                )}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </AccordionItemPanel>
                        </FlexBox>
                    </AccordionItem>
                </Accordion>
            </div>
        </FlexBox>
    </FlexBox>
);

export { categoryFilterNNTemplate };
