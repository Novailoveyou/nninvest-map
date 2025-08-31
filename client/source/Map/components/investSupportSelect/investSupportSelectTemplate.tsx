import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import { FlexBox } from 'ws-react-flex-layout';
import { IInvestSupportSelect } from './investSupportSelect';

const investSupportSelectTemplate = (context: IInvestSupportSelect) => (
    <>
        <FlexBox
            // key={context.state.investSupport.value.id}
            node={'li'}
            row={'start ctr'}
            className={classnames('layer-select__list-item', {
                'layer-select__list-item--selected': !!context.state.isInvestSupport,
            })}
            onClick={() => context.onChangeInvestSupport(!context.state.isInvestSupport)}
        >
            <span className={classnames('layer-select__list-item-name', 'body-4-accent')}>
                {LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.INVESTSUPPORT,
                )}
            </span>
        </FlexBox>
    </>
);

export { investSupportSelectTemplate };
