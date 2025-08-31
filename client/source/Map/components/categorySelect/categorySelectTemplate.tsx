import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import Select from 'react-select';
import { ICategorySelect } from './categorySelect';
import { WsReactSelect } from 'ws-react-select';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';

const CategorySelectTemplate = (context: ICategorySelect) => (
    <FlexBox className='land-category-wrap'>
        <WsReactSelect
            model={{
                name: LanguageService.getItemBySelectLanguage(
                    context.state.category.value.title,
                    context.props.language,
                ),
                value: JSON.stringify(context.state.category.value),
            }}
            modelField='value'
            visibleField='name'
            notRemove={true}
            topLabel
            items={() =>
                context.state.category.availableValues.map((n) => ({
                    name: LanguageService.getItemBySelectLanguage(n.title, context.props.language),
                    value: JSON.stringify(n),
                }))
            }
            updateModelHandler={(model) => context.onChangeCategory(model.value)}
            prefixClass='land'
            disabled={context.props.disabled}
        />
        {context.props.disabled && (
            <ReactSVG className='land-category__icon' path='/assets/images/svg/chevron.svg' />
        )}
    </FlexBox>
);

export { CategorySelectTemplate };
