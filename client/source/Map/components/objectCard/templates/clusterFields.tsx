import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import { FlexBox } from 'ws-react-flex-layout';
import { TemplateService } from '../../../../Global/services/templateService';
import { AdditionalFieldsInterface } from '../additionalFieldsComponent';

const ClusterDevelopmentFieldsTemplate = (context: AdditionalFieldsInterface) => (
    <>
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
    </>
);

export { ClusterDevelopmentFieldsTemplate };
