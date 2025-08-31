import classnames from 'classnames';
import React from 'react';
import { LanguageService } from 'source/Global/services/languageService';
import { IMunicipalAreaSelect } from './municipalAreaSelect';

const municipalAreaSelectTemplate = (context: IMunicipalAreaSelect) => (
    <select
        className={classnames('municipal-area__select', 'municipal-area__base-scroll')}
        onChange={(event: React.ChangeEvent<HTMLSelectElement>) =>
            context.onChangeMunicipalArea(event.target.value ? event.target.value : null)
        }
        value={context.state.municipalArea.value?.id ?? ''}
    >
        {!!context.state.municipalArea.availableValues &&
            context.state.municipalArea.availableValues
                .sort((a, b) => {
                    if (a.id === null || b.id === null) {
                        return 1;
                    } else {
                        return (
                            context
                                .checkUpperChar(
                                    LanguageService.getItemBySelectLanguage(
                                        a.title /*, context.props.language */,
                                    ),
                                )
                                .charCodeAt(0) -
                            context
                                .checkUpperChar(
                                    LanguageService.getItemBySelectLanguage(
                                        b.title /*, context.props.language */,
                                    ),
                                )
                                .charCodeAt(0)
                        );
                    }
                })
                .map((municipalArea) => (
                    <option
                        key={municipalArea.id}
                        style={{ color: '#80c1ee' }}
                        value={municipalArea.id}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            municipalArea.title,
                            // context.props.language, TODO разобраться с логикой
                        )}
                    </option>
                ))}
    </select>
);

export { municipalAreaSelectTemplate };
