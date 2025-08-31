import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { LanguageService } from '../../../Global/services/languageService';
import { globalConfig } from '../../../config/globalConfig';
import getImageUrl from 'source/Global/functions/getImageUrl';

const municipalAreasEditTemplate = (context) => (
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
                onClick={() => context.goToState(`/admin/dictionary/${context.state.item.id}/view`)}
            >
                Отменить
            </div>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() => context.openRemoveItem()}
            >
                Удалить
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
                            updateCallback={(e) =>
                                context.updateFieldTitle(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                )
                            }
                        />
                    </FlexBox>
                </FlexBox>
            </div>
        )}
        <FlexBox
            flex={true}
            row='start center'
            style={{
                marginBottom: '10px',
            }}
        >
            <div
                style={{
                    marginLeft: '15px',
                    marginRight: '15px',
                    color: '#0034a6',
                    fontSize: '13px',
                    textAlign: 'left',
                    width: 'fit-content',
                }}
            >
                Территориальный менеджер
            </div>
            <div
                style={{
                    padding: '6px',
                    overflow: 'hidden',
                    borderRadius: '3px',
                    background: '#8b8b90',
                    color: '#fff',
                    'font-size': '14px',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    width: 'fit-content',
                }}
                onClick={() => context.addNewAreaContact()}
            >
                Добавить нового территориального менеджера
            </div>
        </FlexBox>
        {context.state.selectLanguage &&
            context.state.item.areaContacts &&
            context.state.item.areaContacts.map((contact) => {
                return (
                    <div
                        key={contact._id || contact.id}
                        className={classnames('dictionary-list__input-wrap')}
                    >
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
                                    <FlexBox
                                        // row="start center"
                                        column='start center'
                                        style={{
                                            width: '100%',
                                        }}
                                    >
                                        <label
                                            className={classnames('object-wrap__image-text')}
                                            style={{
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                                cursor: 'pointer',
                                                width: '-moz-available',
                                                overflow: 'hidden',
                                                margin: '0 0 12px',
                                                position: 'relative',
                                            }}
                                        >
                                            {contact.photo
                                                ? 'Обновить фотографию'
                                                : 'Добавить фотографию'}
                                            <br />
                                            (Фaйл менее 10 Мб)
                                            <input
                                                onChange={(e) =>
                                                    context.uploadImage(
                                                        e,
                                                        contact._id || contact.id,
                                                    )
                                                }
                                                type='file'
                                                hidden
                                            />
                                        </label>
                                        {!!contact.photo && (
                                            <div
                                                className={classnames('object-wrap__image-text')}
                                                style={{ marginLeft: 0 }}
                                                onClick={() =>
                                                    context.removePhoto(
                                                        context.state.item.id ||
                                                            context.state.item._id,
                                                        contact.id || contact._id,
                                                    )
                                                }
                                            >
                                                Удалить фотографию
                                            </div>
                                        )}
                                    </FlexBox>
                                </div>
                                <FlexBox flex={true}>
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
                                        updateCallback={(e) =>
                                            context.updateFieldAreaName(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                contact.id || contact._id,
                                                context.state.selectLanguage.value,
                                            )
                                        }
                                    />
                                </FlexBox>
                                <FlexBox className={classnames('offset-field')} flex={true}>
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
                                        updateCallback={(e) =>
                                            context.updateFieldAreaPhone(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                contact.id || contact._id,
                                            )
                                        }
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
                                        updateCallback={(e) =>
                                            context.updateFieldAreaEmail(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                contact.id || contact._id,
                                            )
                                        }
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
                                        updateCallback={(e) =>
                                            context.updateFieldAreaPost(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                contact.id || contact._id,
                                                context.state.selectLanguage.value,
                                            )
                                        }
                                    />
                                </FlexBox>
                                <FlexBox row='center' style={{ marginTop: '25px' }}>
                                    <i
                                        className={classnames('material-icons', 'md-18', 'pointer')}
                                        onClick={() =>
                                            context.removeAreaContact(contact.id || contact._id)
                                        }
                                    >
                                        close
                                    </i>
                                </FlexBox>
                            </FlexBox>
                        </FlexBox>
                    </div>
                );
            })}
        <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
            <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}></FlexBox>
            <div
                className={classnames('dictionary-list__button', {
                    'dictionary-list__button--disabled': !context.itemIsValid,
                })}
                onClick={() => (context.itemIsValid ? context.actionUpdateItem() : null)}
            >
                Сохранить
            </div>
        </FlexBox>
    </div>
);

export { municipalAreasEditTemplate };
