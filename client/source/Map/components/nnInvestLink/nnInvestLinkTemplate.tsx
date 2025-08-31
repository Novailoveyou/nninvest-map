import classnames from 'classnames';
import * as React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const nnInvestLinkTemplate = () => {
    return (
        <FlexBox
            row={'ctr'}
            className={classnames('nn-inves-link', 'top-action-panel__action-button')}
        >
            <FlexBox
                row={'ctr'}
                className={classnames('nn-inves-link', 'top-action-panel__action-button')}
            >
                <FlexBox
                    node={'button'}
                    className={classnames('nn-inves-link__toggle-trigger')}
                    onClick={() =>
                        window.open(
                            LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.MAIN_SITE_LINK,
                            ),
                        )
                    }
                >
                    <FlexBox
                        row={'ctr'}
                        className={classnames('nn-inves-link__toggle-trigger-icon-wrapper')}
                    >
                        <img
                            className={classnames('nn-inves-link__toggle-trigger-icon')}
                            src='/assets/images/gerb.png'
                            alt=''
                        />
                    </FlexBox>
                </FlexBox>
            </FlexBox>
        </FlexBox>
    );
};

export default nnInvestLinkTemplate;
