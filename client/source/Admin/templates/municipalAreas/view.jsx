import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { LanguageService } from '../../../Global/services/languageService';
import { globalConfig } from '../../../config/globalConfig';
import getImageUrl from 'source/Global/functions/getImageUrl';

const municipalAreasViewTemplate = (context) => (
    <div className={classnames('dictionary-list__edit-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
            <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                <span
                    className={classnames('pointer', 'link-text')}
                    onClick={() => context.goToState('/admin/dictionary/municipal-areas')}
                >
                    Муниципальные образования
                </span>
                <span> / </span>
                <span>
                    {LanguageService.getItemBySelectLanguage(
                        context.state.item.title,
                        context.props.language.languages,
                    )}
                </span>
            </FlexBox>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() => context.openRemoveItem()}
            >
                Удалить
            </div>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() =>
                    context.goToState('/admin/dictionary/' + context.state.item.id + '/edit')
                }
            >
                Редактировать
            </div>
        </FlexBox>
        <WsReactDictionaryListFilterWrap
            config={{
                rows: [
                    [
                        {
                            model: context.state.selectLanguage,
                            placeholder: '',
                            label: '',
                            isSelect: true,
                            notRemove: true,
                            items: () => context.props.language.languages,
                            visibleField: 'name',
                            modelField: 'value',
                            updateModelHandler: (selectLanguage) =>
                                context.updateSelectLanguage(selectLanguage),
                            flex: true,
                        },
                    ],
                ],
            }}
        />
        {context.state.selectLanguage && (
            <div className={classnames('dictionary-list__input-wrap')}>
                <FlexBox row='start center'>
                    <FlexBox flex={true}>
                        <WsReactInput
                            required={context.state.selectLanguage.default}
                            placeholder={'Наименование (' + context.state.selectLanguage.name + ')'}
                            label={'Наименование (' + context.state.selectLanguage.name + ')'}
                            value={
                                context.state.item.title &&
                                context.state.item.title[context.state.selectLanguage.value]
                                    ? context.state.item.title[context.state.selectLanguage.value]
                                    : ''
                            }
                            disabled={true}
                        />
                    </FlexBox>
                </FlexBox>
            </div>
        )}
        {context.state.selectLanguage && context.areaContacts.length !== 0 && (
            <FlexBox flex={true}>
                <div
                    style={{
                        marginLeft: '15px',
                        marginBottom: '10px',
                        color: '#0034a6',
                        fontSize: '13px',
                        textAlign: 'left',
                        width: '100%',
                    }}
                >
                    Территориальный менеджер
                </div>
            </FlexBox>
        )}
        {context.state.selectLanguage &&
            context.areaContacts.map((contact) => {
                return (
                    <div key={contact.id} className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true} row='space-between center'>
                                <div
                                    className={classnames('image-container')}
                                    style={{
                                        maxWidth: '170px',
                                        marginTop: '19px',
                                        marginRight: '15px',
                                        justifyContent: 'center',
                                    }}
                                >
                                    {!!contact.photo && (
                                        <FlexBox
                                            row='center center'
                                            style={{
                                                maxWidth: '170px',
                                                maxHeight: '170px',
                                                marginBottom: '10px',
                                            }}
                                        >
                                            <img
                                                style={{
                                                    width: '100px',
                                                    height: '100px',
                                                    objectFit: 'cover',
                                                }}
                                                src={getImageUrl(
                                                    decodeURI(
                                                        `${globalConfig.api.replace(
                                                            '/api',
                                                            '',
                                                        )}/static/${contact.photo}`,
                                                    ),
                                                )}
                                                alt=''
                                                onError={(e) => {
                                                    e.currentTarget.src =
                                                        'assets/images/no-image.png';
                                                }}
                                            />
                                        </FlexBox>
                                    )}
                                </div>
                                <FlexBox className={classnames('offset-field')} flex={true}>
                                    <WsReactInput
                                        topLabel={true}
                                        placeholder={
                                            'ФИО (' + context.state.selectLanguage.name + ')'
                                        }
                                        label={'ФИО (' + context.state.selectLanguage.name + ')'}
                                        value={
                                            contact.name &&
                                            contact.name[context.state.selectLanguage.value]
                                                ? contact.name[context.state.selectLanguage.value]
                                                : ''
                                        }
                                        disabled={true}
                                    />
                                </FlexBox>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        className={classnames('offset-field')}
                                        topLabel={true}
                                        placeholder={
                                            'Телефон (' + context.state.selectLanguage.name + ')'
                                        }
                                        label={
                                            'Телефон (' + context.state.selectLanguage.name + ')'
                                        }
                                        value={contact.phone ? contact.phone : ''}
                                        disabled={true}
                                    />
                                </FlexBox>
                                <FlexBox className={classnames('offset-field')} flex={true}>
                                    <WsReactInput
                                        className={classnames('offset-field')}
                                        topLabel={true}
                                        placeholder={
                                            'Почта (' + context.state.selectLanguage.name + ')'
                                        }
                                        label={'Почта (' + context.state.selectLanguage.name + ')'}
                                        value={contact.email ? contact.email : ''}
                                        disabled={true}
                                    />
                                </FlexBox>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        className={classnames('offset-field')}
                                        topLabel={true}
                                        placeholder={
                                            'Должность (' + context.state.selectLanguage.name + ')'
                                        }
                                        label={
                                            'Должность (' + context.state.selectLanguage.name + ')'
                                        }
                                        value={
                                            contact.post &&
                                            contact.post[context.state.selectLanguage.value]
                                                ? contact.post[context.state.selectLanguage.value]
                                                : ''
                                        }
                                        disabled={true}
                                    />
                                </FlexBox>
                            </FlexBox>
                        </FlexBox>
                    </div>
                );
            })}
    </div>
);

export { municipalAreasViewTemplate };
