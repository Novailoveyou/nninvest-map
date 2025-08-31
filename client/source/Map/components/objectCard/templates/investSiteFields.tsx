import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import { FlexBox } from 'ws-react-flex-layout';
import { TemplateService } from '../../../../Global/services/templateService';
import { AdditionalFieldsInterface } from '../additionalFieldsComponent';

const InvestSiteFieldsTemplate = (context: AdditionalFieldsInterface) => (
    <>
        {/* {
                  context.props.selectedObject.item.landCategory &&
                  <FlexBox
                        flex
                        className={classnames(
                              'object-card-data-block',
                        )}
                  >
                        <div
                              className={classnames(
                                    'body-1',
                                    'object-card-data-block__title',
                              )}
                              data-template={TemplateService.getTemplateAttribute()}
                        >
                              Категория земель:
                        </div>
                        <div
                              className={classnames(
                                    'body-3',
                                    'object-card-data-block__value',
                              )}
                              data-template={TemplateService.getTemplateAttribute()}
                        >
                              { context.state.landCategoriesMap[context.props.selectedObject.item.landCategory] }
                        </div>
                  </FlexBox>
            } */}
        {context.isAccessProp(context.props.selectedObject.item.privileges) && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.PREFERENCES,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.privileges,
                    )}
                </div>
            </FlexBox>
        )}
        {context.isAccessProp(context.props.selectedObject.item.freeAreas) && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.FREE_AREAS,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.freeAreas,
                    )}
                </div>
            </FlexBox>
        )}
        {context.isAccessProp(context.props.selectedObject.item.residentsCount) && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.RESIDENTS_COUNT,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.residentsCount,
                    )}
                </div>
            </FlexBox>
        )}
    </>
);

export { InvestSiteFieldsTemplate };
