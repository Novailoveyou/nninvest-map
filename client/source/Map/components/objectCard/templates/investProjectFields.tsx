import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import { FlexBox } from 'ws-react-flex-layout';
import { TemplateService } from '../../../../Global/services/templateService';
import { AdditionalFieldsInterface } from '../additionalFieldsComponent';

const InvestProjectFieldsTemplate = (context: AdditionalFieldsInterface) => (
    <>
        {context.isAccessProp(context.props.selectedObject.item.privileges) && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    Льготы и преференции:
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.privileges,
                    )}
                    :
                </div>
            </FlexBox>
        )}
        {context.props.selectedObject.item.industry && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    Отрасль:
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {context.props.selectedObject.item.industry
                        ? `${LanguageService.getItemBySelectLanguage(
                              context.props.selectedObject.item.industry.title,
                              context.props.language.languages,
                              true,
                          )}`
                        : LanguageService.getItemBySelectLanguage(
                              LanguageService.LANGUAGES_ITEMS.NO,
                          )}
                </div>
            </FlexBox>
        )}
        {context.props.selectedObject.item.specialization && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.SPECIALISATION,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.specialization,
                    )}
                    :
                </div>
            </FlexBox>
        )}
        {context.props.selectedObject.item.manufacturedProducts && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.MANUFACTURED_PRODUCTS,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.manufacturedProducts,
                    )}
                    :
                </div>
            </FlexBox>
        )}
        {context.props.selectedObject.item.workplacesCount && (
            <FlexBox flex className={classnames('object-card-data-block')}>
                <div
                    className={classnames('body-1', 'object-card-data-block__title')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.WORKSPACES,
                    )}
                    :
                </div>
                <div
                    className={classnames('body-3', 'object-card-data-block__value')}
                    data-template={TemplateService.getTemplateAttribute()}
                >
                    {LanguageService.getItemBySelectLanguage(
                        context.props.selectedObject.item.workplacesCount,
                    )}
                    :
                </div>
            </FlexBox>
        )}
    </>
);

export { InvestProjectFieldsTemplate };
