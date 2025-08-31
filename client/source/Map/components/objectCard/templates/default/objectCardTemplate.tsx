import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../../../Global/services/languageService';
import { TYPE_OBJECT } from '../../../../enums/typeObject';
import { MapService } from '../../../../service/mapService';
import { ObjectCardInterface } from '../../objectCardComponent';
import { AdditionalFieldsComponent } from '../../additionalFieldsComponent';

const objectCardTemplate = (context: ObjectCardInterface) => (
    <>
        {!!context.props.showFullInfoMarkerMobile && !context.widthMD() && (
            <div
                className={classnames('layer-selected--back')}
                onClick={context.props.closeFullInfoMarkerMobile}
            />
        )}
        {!!context.props.selectedObject &&
            (context.widthMD() || !!context.props.showFullInfoMarkerMobile) && (
                <FlexBox
                    className={classnames('map-object-card__card-wrapper', {
                        'map-object-card__card-wrapper--left-view':
                            context.props.leftView && !context.props.searchString,
                        'map-object-card__card-wrapper--mobile-view':
                            !!context.props.showFullInfoMarkerMobile &&
                            !!context.props.selectedObject &&
                            !context.widthMD(),
                    })}
                >
                    <FlexBox className={classnames('map-object-card__card-header')}>
                        <FlexBox
                            flex={true}
                            column='start'
                            className='map-object-card__img-wrapper'
                        >
                            <img
                                className='map-object-card__img'
                                // src={`${context.props.selectedObject.item.photo ? `${globalConfig.api}/objects-service/photo/${context.props.selectedObject.item.photo}` : ('/assets/images/default.png')}`}
                                src='https://images.unsplash.com/photo-1588263270675-835a3cd0bd12?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=700&q=80'
                            />
                            <div className='map-object-card__img-wrapper--back' />
                            <ReactSVG
                                className={classnames('map-object-card__close-icon')}
                                path={'/assets/images/svg/settings/ic_filter_clear.svg'}
                                onClick={context.props.closeFullInfoMarkerMobile}
                            />
                            {!!context.props.selectedObject.item.link && (
                                <div className='map-object-card__external-link-wrapper'>
                                    <a
                                        className='map-object-card__external-link'
                                        href={`${LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.link,
                                            context.props.language.languages,
                                        )}`}
                                        rel='noopener noreferrer'
                                        target='_blank'
                                    >
                                        <span
                                            className={classnames(
                                                'map-object-card__external-link-text',
                                                'title',
                                            )}
                                        >
                                            Открыть на портале
                                        </span>
                                        <i
                                            className={classnames(
                                                'material-icons',
                                                'map-object-card__external-link-icon',
                                            )}
                                        >
                                            arrow_forward
                                        </i>
                                    </a>
                                </div>
                            )}
                        </FlexBox>
                        <div className='map-object-card__title-wrapper'>
                            <div className='map-object-card__object-title'>
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.title,
                                    context.props.language.languages,
                                )}
                            </div>
                            <div className='map-object-card__object-category'>
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.category.name,
                                    context.props.language.languages,
                                )}
                            </div>
                        </div>
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value && (
                            <FlexBox
                                className={classnames('map-object-card__object-flag-icons-wrapper')}
                                row='space-between center'
                                flex={true}
                            >
                                <ReactSVG
                                    className={classnames('map-object-card__object-flag-icon', {
                                        'map-object-card__object-flag-icon--selected':
                                            context.props.selectedObject.item.heatSupply,
                                    })}
                                    path={'/assets/images/svg/Icon_object_heat.svg'}
                                />
                                <ReactSVG
                                    className={classnames('map-object-card__object-flag-icon', {
                                        'map-object-card__object-flag-icon--selected':
                                            context.props.selectedObject.item.gasSupply,
                                    })}
                                    path={'/assets/images/svg/Icon_object_gas.svg'}
                                />
                                <ReactSVG
                                    className={classnames('map-object-card__object-flag-icon', {
                                        'map-object-card__object-flag-icon--selected':
                                            context.props.selectedObject.item.powerSupply,
                                    })}
                                    path={'/assets/images/svg/Icon_object_energy.svg'}
                                />
                                <ReactSVG
                                    className={classnames('map-object-card__object-flag-icon', {
                                        'map-object-card__object-flag-icon--selected':
                                            context.props.selectedObject.item.separateEntry,
                                    })}
                                    path={'/assets/images/svg/Icon_object_barrier.svg'}
                                />
                                <ReactSVG
                                    className={classnames('map-object-card__object-flag-icon', {
                                        'map-object-card__object-flag-icon--selected':
                                            context.props.selectedObject.item.accessRoads,
                                    })}
                                    path={'/assets/images/svg/Icon_object_car.svg'}
                                />
                            </FlexBox>
                        )}
                        <FlexBox
                            column='start'
                            className='map-object-card__object-attributes-wrapper'
                        >
                            {/* Адрес */}
                            <FlexBox
                                flex={true}
                                row='start center'
                                className={classnames('map-object-card__object-attribute', {
                                    'map-object-card__object-attribute--shortcut-border':
                                        context.props.selectedObject.item.type.value ===
                                        TYPE_OBJECT.INVESTMENT_OBJECT.value,
                                })}
                            >
                                <i
                                    className={classnames(
                                        'material-icons',
                                        'map-object-card__object-attribute-icon',
                                    )}
                                >
                                    location_on
                                </i>
                                <FlexBox
                                    flex={true}
                                    className={classnames(
                                        'map-object-card__object-attribute-content',
                                    )}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.address,
                                        context.props.language.languages,
                                    )}
                                </FlexBox>
                            </FlexBox>
                            {/* Состояние объекта */}
                            {context.props.selectedObject.item.type.value ===
                                TYPE_OBJECT.INVESTMENT_OBJECT.value && (
                                <FlexBox
                                    flex={true}
                                    row='start center'
                                    className={classnames('map-object-card__object-attribute', {
                                        'map-object-card__object-attribute--shortcut-border':
                                            context.props.selectedObject.item.type.value ===
                                            TYPE_OBJECT.INVESTMENT_OBJECT.value,
                                    })}
                                >
                                    <i
                                        className={classnames(
                                            'material-icons',
                                            'map-object-card__object-attribute-icon',
                                        )}
                                    >
                                        access_time
                                    </i>
                                    <FlexBox
                                        flex={true}
                                        className='map-object-card__object-attribute-content'
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.stateObject.title,
                                            context.props.language.languages,
                                        )}
                                    </FlexBox>
                                </FlexBox>
                            )}
                            <AdditionalFieldsComponent
                                selectedObject={context.props.selectedObject}
                                language={context.props.language}
                            ></AdditionalFieldsComponent>
                            {/* Объём инвестиций */}
                            {context.props.selectedObject.item.type.value ===
                                TYPE_OBJECT.INVESTMENT_OBJECT.value && (
                                <FlexBox
                                    row='start center'
                                    className='map-object-card__object-attribute'
                                >
                                    <i
                                        className={classnames(
                                            'material-icons',
                                            'map-object-card__object-attribute-icon',
                                        )}
                                    >
                                        pie_chart
                                    </i>
                                    <FlexBox
                                        flex={true}
                                        row='space-between'
                                        className='map-object-card__object-attribute-content'
                                    >
                                        <div>Объём инвестиций</div>
                                        <FlexBox flex={true} row='end'>
                                            {context.props.selectedObject.item.sumInvestments ? (
                                                <FlexBox row='start center'>
                                                    <div className='map-object-card__object-amount-digit'>
                                                        {
                                                            MapService.amountFinancing(
                                                                context.props.selectedObject.item
                                                                    .sumInvestments,
                                                            ).count
                                                        }
                                                    </div>
                                                    <div className='map-object-card__object-amount-text'>
                                                        {MapService.amountFinancing(
                                                            context.props.selectedObject.item
                                                                .sumInvestments,
                                                        ).isBill
                                                            ? 'млрд руб.'
                                                            : 'млн руб.'}
                                                    </div>
                                                </FlexBox>
                                            ) : (
                                                <div className='map-object-card__object-amount-text'>
                                                    отсутствуют
                                                </div>
                                            )}
                                        </FlexBox>
                                    </FlexBox>
                                </FlexBox>
                            )}
                            {/* Форма собственности */}
                            {context.props.selectedObject.item.type.value ===
                                TYPE_OBJECT.PROPERTY.value && (
                                <FlexBox
                                    row='start center'
                                    className='map-object-card__object-attribute'
                                >
                                    <i
                                        className={classnames(
                                            'material-icons',
                                            'map-object-card__object-attribute-icon',
                                        )}
                                    >
                                        account_balance
                                    </i>
                                    <FlexBox
                                        flex={true}
                                        column='start'
                                        className='map-object-card__object-attribute-content'
                                    >
                                        {context.props.selectedObject.item.typeOfOwnership && (
                                            <div>
                                                {context.props.selectedObject.item.typeOfOwnership
                                                    .title
                                                    ? LanguageService.getItemBySelectLanguage(
                                                          context.props.selectedObject.item
                                                              .typeOfOwnership.title,
                                                          context.props.language.languages,
                                                      )
                                                    : LanguageService.getItemBySelectLanguage(
                                                          LanguageService.LANGUAGES_ITEMS.NO,
                                                          context.props.language.languages,
                                                      )}
                                            </div>
                                        )}
                                        {context.props.selectedObject.item.owner && (
                                            <div
                                                className={classnames(
                                                    'map-object-card__object-attribute-content--onclick',
                                                )}
                                                onClick={context.handlerClickShowOwner}
                                            >
                                                {context.state.showOwner
                                                    ? LanguageService.getItemBySelectLanguage(
                                                          context.props.selectedObject.item.owner,
                                                          context.props.language.languages,
                                                      )
                                                    : 'Собственник'}
                                            </div>
                                        )}
                                    </FlexBox>
                                </FlexBox>
                            )}
                            {/* Контактное лицо */}
                            {context.props.selectedObject.item.type.value ===
                                TYPE_OBJECT.PROPERTY.value && (
                                <FlexBox
                                    row='start center'
                                    className='map-object-card__object-attribute'
                                >
                                    <i
                                        className={classnames(
                                            'material-icons',
                                            'map-object-card__object-attribute-icon',
                                        )}
                                    >
                                        phone
                                    </i>
                                    <FlexBox
                                        flex={true}
                                        column='start'
                                        className='map-object-card__object-attribute-content'
                                    >
                                        {context.props.selectedObject.item.contact && (
                                            <div>
                                                {LanguageService.getItemBySelectLanguage(
                                                    context.props.selectedObject.item.contact,
                                                    context.props.language.languages,
                                                )}
                                            </div>
                                        )}
                                        {context.props.selectedObject.item.phone && (
                                            <div
                                                className={classnames(
                                                    'map-object-card__object-attribute-content--onclick',
                                                )}
                                                onClick={context.handlerClickShowPhone}
                                            >
                                                {context.state.showPhone
                                                    ? LanguageService.getItemBySelectLanguage(
                                                          context.props.selectedObject.item.phone,
                                                          context.props.language.languages,
                                                      )
                                                    : 'Телефон'}
                                            </div>
                                        )}
                                    </FlexBox>
                                </FlexBox>
                            )}
                        </FlexBox>
                    </FlexBox>
                </FlexBox>
            )}
    </>
);

export default objectCardTemplate;
