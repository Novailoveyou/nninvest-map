import classnames from 'classnames';
import React from 'react';
import ImgsViewer from 'react-images-viewer';
import * as DOMPurify from 'dompurify';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { UtilService } from 'ws-react-global-module/lib/services';
import { LanguageService } from '../../../../../Global/services/languageService';
import { TemplateService } from '../../../../../Global/services/templateService';
import { globalConfig } from '../../../../../config/globalConfig';
import { TYPE_OBJECT } from '../../../../enums/typeObject';
import { AdditionalFieldsComponent } from '../../additionalFieldsComponent';
import { ObjectCardInterface } from '../../objectCardComponent';
import getImageUrl from 'source/Global/functions/getImageUrl';

const photo =
    'https://images.unsplash.com/photo-1588263270675-835a3cd0bd12?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=700&q=80';
const photos = [photo, photo, photo, photo, photo, photo, photo, photo, photo, photo, photo];

// const defaultContact = 'АО «Корпорация развития Нижегородской области»';
const defaultPhone = '8 (831) 469-08-81';

// const defaultPhoto = 'https://images.unsplash.com/photo-1475518845976-0fd87b7e4e5d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1050&q=80';
// const defaultPhoto = 'assets/images/no-image.png';

const defaultPurifyOptions = {
    ALLOWED_TAGS: ['#text', 'a'],
    ALLOWED_ATTR: ['href', 'target'],
};

const objectCardTemplate = (context: ObjectCardInterface) => (
    <>
        {!!context.props.selectedObject &&
            !context.props.selectedMunicipalArea &&
            (context.widthMD() || context.props.showFullInfoMarkerMobile) && (
                <div
                    className={classnames(
                        'map-object-card-nn-wrapper',
                        {
                            'map-object-card-nn-wrapper--mobile-view':
                                context.props.showFullInfoMarkerMobile &&
                                !!context.props.selectedObject &&
                                !context.widthMD(),
                        },
                        {
                            'map-object-card-nn-wrapper--left-view': context.props.leftView,
                        },
                    )}
                >
                    <div
                        className={classnames('map-object-card-nn', {
                            'map-object-card-nn--loading': context.props.selectedObject.loadingData,
                        })}
                    >
                        <FlexBox
                            row={'sb ctr'}
                            className={classnames(
                                'object-card-data-block',
                                'map-object-card-nn__header',
                            )}
                        >
                            {context.props.selectedObject.item.category && (
                                <div
                                    className={classnames('title', 'map-object-card-nn__category')}
                                    data-template={TemplateService.getTemplateAttribute()}
                                    title={LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.category.name,
                                        context.props.language.languages,
                                    )}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.category.name,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            )}
                            <ReactSVG
                                className={'map-object-card-nn__close-icon'}
                                path={'assets/images/svg/settings/ic_filter_clear.svg'}
                                onClick={() => context.props.closeFullInfoMarkerMobile()}
                            />
                        </FlexBox>
                        {
                            // context.props.selectedObject.item.photos.length > 0 &&
                            // photos.length > 0 &&
                            context.props.selectedObject.item.photos.length > 0 ? (
                                <img
                                    onLoad={(e) => {
                                        if (e.currentTarget.naturalHeight < 200) {
                                            e.currentTarget.style.objectFit = 'unset';
                                        }
                                    }}
                                    onError={(e) => {
                                        e.currentTarget.src = 'assets/images/no-image.png';
                                    }}
                                    className={classnames('master-photo')}
                                    src={
                                        context.props.selectedObject.item.photos.length > 0
                                            ? getImageUrl(
                                                  `${globalConfig.api.replace('/api', '')}/static/${
                                                      context.props.selectedObject.item.photos[0]
                                                  }`,
                                              )
                                            : context.getDefaultImage()
                                    }
                                    onClick={() =>
                                        context.props.selectedObject.item.photos.length > 0
                                            ? context.onViewImage(0)
                                            : null
                                    }
                                    // src={photos[0]}
                                    // onClick={() => context.onViewImage(0)}
                                    // alt={LanguageService.getItemBySelectLanguage(context.props.selectedObject.item.title, context.props.language.languages, true)}
                                    alt=''
                                />
                            ) : (
                                <ReactSVG
                                    className={classnames(
                                        'master-photo-not-exist',
                                        // ...context.getDefaultImageClasses()
                                        'default-category',
                                    )}
                                    {...context.getDefaultColor()}
                                    path={context.getDefaultImage()}
                                    onClick={() =>
                                        context.props.selectedObject.item.photos.length > 0
                                            ? context.onViewImage(0)
                                            : null
                                    }
                                />
                            )
                        }
                        <FlexBox style={{ marginTop: '1px' }} row='start center'>
                            {context.props.selectedObject.item.photos
                                // photos
                                .map(
                                    (item: any, index: number) =>
                                        index > 0 &&
                                        index < 6 && (
                                            <img
                                                style={{ marginRight: index !== 5 ? '1px' : 0 }}
                                                key={index}
                                                className={classnames('image-gallery-item')}
                                                src={getImageUrl(
                                                    `${globalConfig.api.replace(
                                                        '/api',
                                                        '',
                                                    )}/static/${item}`,
                                                )}
                                                // src={item}
                                                onClick={() => context.onViewImage(index)}
                                                onError={(e) => {
                                                    e.currentTarget.src =
                                                        'assets/images/no-image.png';
                                                }}
                                                alt=''
                                            ></img>
                                        ),
                                )}
                        </FlexBox>
                        {context.props.selectedObject.item.photos.length ? (
                            <FlexBox
                                row='start center'
                                style={{ marginBottom: '20px', marginTop: '1px' }}
                            >
                                {context.props.selectedObject.item.photos
                                    // photos
                                    .map(
                                        (item: any, index: number) =>
                                            index >= 6 && (
                                                <img
                                                    style={{
                                                        // marginLeft: index !== 6 ? "1px" : 0,
                                                        marginRight:
                                                            index !== photos.length - 1 ? '1px' : 0,
                                                    }}
                                                    key={index}
                                                    className={classnames('image-gallery-item')}
                                                    src={getImageUrl(
                                                        `${globalConfig.api.replace(
                                                            '/api',
                                                            '',
                                                        )}/static/${item}`,
                                                    )}
                                                    // src={item}
                                                    onClick={() => context.onViewImage(index)}
                                                    alt=''
                                                ></img>
                                            ),
                                    )}
                            </FlexBox>
                        ) : (
                            <div></div>
                        )}
                        <ImgsViewer
                            imgs={context.props.selectedObject.item.photos
                                // photos
                                .map((item: string) => ({
                                    src: getImageUrl(
                                        decodeURI(
                                            `${globalConfig.api.replace(
                                                '/api',
                                                '',
                                            )}/static/${item}`,
                                        ),
                                    ),
                                    caption: context.getPhotoComment(item),
                                    // src: item,
                                    // caption: '123123123 dfgdfg',
                                }))}
                            currImg={context.state.currImg}
                            isOpen={context.state.viewerIsOpen}
                            onClickPrev={context.onClickPrev}
                            onClickNext={context.onClickNext}
                            onClose={context.onClose}
                            closeBtnTitle={LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.CLOSE,
                            )}
                        />

                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.INVESTMENT_OBJECT.value &&
                            context.props.selectedObject.item.stateObject && (
                                <div
                                    className={classnames(
                                        'caption',
                                        'text-overflow',
                                        'map-object-card-nn__object-state-wrapper',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    <span
                                        className={classnames('object-card-badge')}
                                        title={LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.stateObject.title,
                                            context.props.language.languages,
                                            true,
                                        )}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.stateObject.title,
                                            context.props.language.languages,
                                            true,
                                        )}
                                    </span>
                                </div>
                            )}
                        <div
                            style={{ gap: '5px' }}
                            className={classnames(
                                'object-card-data-block',
                                'body-4',
                                'object-card-data-block__button-wrap',
                            )}
                            data-template={TemplateService.getTemplateAttribute()}
                        >
                            <div>
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.title,
                                    context.props.language.languages,
                                    true,
                                )}
                            </div>
                            {
                                <button
                                    className={classnames('object-card-data-block__button')}
                                    onClick={context.props.share}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.SHARE_CARD,
                                    )}
                                </button>
                            }
                            {[TYPE_OBJECT.SEZ.value].includes(
                                context.props.selectedObject.item.type.value,
                            ) && (
                                <a
                                    href='https://sezkulibin.ru/#beresidents'
                                    target='_blank'
                                    className={classnames('object-card-data-block__button')}
                                    rel='noreferrer'
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.BECOME_RESIDENT,
                                    )}
                                </a>
                            )}
                        </div>
                        {[
                            TYPE_OBJECT.TASED.value,
                            TYPE_OBJECT.SEZ.value,
                            TYPE_OBJECT.PROPERTY.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.selectedObject.item.typeArea && (
                                <div
                                    className={classnames(
                                        'caption',
                                        'text-overflow',
                                        'object-card-data-block',
                                        'map-object-card-nn__object-type-area-wrapper',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    <span className={classnames('object-card-badge')}>
                                        {context.props.selectedObject.item.typeArea.name}
                                    </span>
                                </div>
                            )}
                        {[TYPE_OBJECT.PROPERTY.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) && (
                            <FlexBox
                                row={'start'}
                                className={classnames('object-card-data-block-row')}
                            >
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.AREA,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {context.props.selectedObject.item.area
                                            ? context.localeString(
                                                  Number(context.props.selectedObject.item.area),
                                              )
                                            : '-'}
                                    </div>
                                </FlexBox>
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.CADASTRAL_NUMBER,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        <a
                                            className='cadastre-link'
                                            target='_blank'
                                            rel='noreferrer noopener'
                                            href={
                                                context.props.selectedObject.cadastreExternalLink ||
                                                undefined
                                            }
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                context.props.selectedObject.item.cadastralNumber,
                                                context.props.language.languages,
                                                true,
                                            )}
                                        </a>
                                    </div>
                                </FlexBox>
                            </FlexBox>
                        )}
                        {[TYPE_OBJECT.SEZ.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) && (
                            <FlexBox
                                row={'start'}
                                className={classnames(
                                    'object-card-data-block-row',
                                    'object-card-data-block-row--offset',
                                )}
                            >
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.AREA,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {context.props.selectedObject.item.area
                                            ? context.round(
                                                  Number(context.props.selectedObject.item.area),
                                                  1,
                                              )
                                            : '-'}
                                    </div>
                                </FlexBox>
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.FREE_AREAS,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.freeAreas,
                                            context.props.language.languages,
                                            true,
                                        )}
                                    </div>
                                </FlexBox>
                            </FlexBox>
                        )}
                        {[TYPE_OBJECT.PROPERTY.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.ADDRESS,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.address,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.TASED.value,
                            TYPE_OBJECT.SEZ.value,
                            TYPE_OBJECT.TARIFF.value,
                            TYPE_OBJECT.MINERAL.value,
                            TYPE_OBJECT.ENGINEERING.value,
                            TYPE_OBJECT.RAILWAY.value,
                            TYPE_OBJECT.ELECTRICITY_OBJECT.value,
                            TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.municipalAreas.find(
                                (item) =>
                                    item._id === context.props.selectedObject.item.municipalArea,
                            ) && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.language.languages,
                                            context.props.municipalAreas.find(
                                                (item) =>
                                                    item._id ===
                                                    context.props.selectedObject.item.municipalArea,
                                            )?.title || '',
                                            true,
                                        )}
                                    </div>
                                </FlexBox>
                            )}
                        {[TYPE_OBJECT.SEZ.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.DIRECTION_ACTIVITY,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.directionActivity,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[TYPE_OBJECT.TASED.value, TYPE_OBJECT.SEZ.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) &&
                            context.props.selectedObject.item.taxes
                                .filter(
                                    (item: {
                                        name: { [x: string]: any };
                                        value: { [x: string]: any };
                                    }) => {
                                        const lang = LanguageService.getSelectLanguage();
                                        return item.name[lang.value] && item.value[lang.value];
                                    },
                                )
                                .map((item: { name: any; value: any }) => (
                                    <FlexBox
                                        flex
                                        className={classnames(
                                            'object-card-data-block',
                                            'has-href-link',
                                        )}
                                    >
                                        <pre
                                            className={classnames(
                                                'body-1',
                                                'object-card-data-block__title',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                item.name,
                                                context.props.language.languages,
                                                true,
                                            )}
                                            :
                                        </pre>
                                        <pre
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(
                                                    LanguageService.getItemBySelectLanguage(
                                                        item.value,
                                                        context.props.language.languages,
                                                        true,
                                                    ),
                                                    defaultPurifyOptions,
                                                ),
                                            }}
                                            style={{ margin: '0' }}
                                            className={classnames(
                                                'body-3',
                                                'object-card-data-block__value',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        />
                                    </FlexBox>
                                ))}
                        {[
                            TYPE_OBJECT.TARIFF.value,
                            TYPE_OBJECT.MINERAL.value,
                            TYPE_OBJECT.ENGINEERING.value,
                            TYPE_OBJECT.TASED.value,
                            TYPE_OBJECT.SEZ.value,
                            TYPE_OBJECT.ELECTRICITY_OBJECT.value,
                            TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value,
                            TYPE_OBJECT.RAILWAY.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.selectedObject.item.features
                                .filter(
                                    (item: {
                                        name: { [x: string]: any };
                                        value: { [x: string]: any };
                                    }) => {
                                        const lang = LanguageService.getSelectLanguage();
                                        return item.name[lang.value] && item.value[lang.value];
                                    },
                                )
                                .map((item: { name: any; value: any }) => (
                                    <FlexBox
                                        flex
                                        className={classnames(
                                            'object-card-data-block',
                                            'has-href-link',
                                        )}
                                    >
                                        <pre
                                            className={classnames(
                                                'body-1',
                                                'object-card-data-block__title',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                item.name,
                                                context.props.language.languages,
                                                true,
                                            )}
                                            :
                                        </pre>
                                        <pre
                                            style={{ margin: '0' }}
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(
                                                    LanguageService.getItemBySelectLanguage(
                                                        item.value,
                                                        context.props.language.languages,
                                                        true,
                                                    ),
                                                    defaultPurifyOptions,
                                                ),
                                            }}
                                            className={classnames(
                                                'body-3',
                                                'object-card-data-block__value',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        />
                                    </FlexBox>
                                ))}
                        {[
                            TYPE_OBJECT.TASED.value,
                            TYPE_OBJECT.SEZ.value,
                            TYPE_OBJECT.PROPERTY.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <FlexBox
                                    row='sb ctr'
                                    className={classnames({
                                        'map-object-card-nn__object-prop-icons': true,
                                        'map-object-card-nn--column': [
                                            TYPE_OBJECT.SEZ.value,
                                        ].includes(context.props.selectedObject.item.type.value),
                                    })}
                                >
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_road_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item
                                                    .transportInfrastructureAvailability,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item
                                                            .transportInfrastructureAvailability,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .transportInfrastructureAvailability,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_power_supply_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item.powerSupply,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .POWER_SUPPLY,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item
                                                            .powerSupply,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .powerSupply,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_gas_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item.gasSupply,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .GAS_SUPPLY,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item.gasSupply,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .gasSupply,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_water_supply_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item.waterSupply,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .WATER_SUPPLY,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item
                                                            .waterSupply,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .waterSupply,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_industrial_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item.waterDisposal,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .WATER_DISPOSAL,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item
                                                            .waterDisposal,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .waterDisposal,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                    <FlexBox flex row='start start'>
                                        {objectPropIcon(
                                            'assets/images/svg/ic_heating_nn.svg',
                                            context.isAccessProp(
                                                context.props.selectedObject.item.heatSupply,
                                            ),
                                        )}
                                        {[TYPE_OBJECT.SEZ.value].includes(
                                            context.props.selectedObject.item.type.value,
                                        ) && (
                                            <FlexBox
                                                flex
                                                className={classnames('object-card-data-block')}
                                            >
                                                <FlexBox
                                                    className={classnames(
                                                        'body-1',
                                                        'object-card-data-block__title',
                                                    )}
                                                    data-template={TemplateService.getTemplateAttribute()}
                                                >
                                                    {LanguageService.getItemBySelectLanguage(
                                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                                            .HEAT_SUPPLY,
                                                    )}
                                                    :
                                                </FlexBox>
                                                <FlexBox
                                                    className={classnames(
                                                        'body-3',
                                                        'object-card-data-block__value',
                                                    )}
                                                >
                                                    {context.isAccessProp(
                                                        context.props.selectedObject.item
                                                            .heatSupply,
                                                    )
                                                        ? LanguageService.getItemBySelectLanguage(
                                                              context.props.selectedObject.item
                                                                  .heatSupply,
                                                              context.props.language.languages,
                                                              true,
                                                          )
                                                        : 'Отсутствует'}
                                                </FlexBox>
                                            </FlexBox>
                                        )}
                                    </FlexBox>
                                </FlexBox>
                            </FlexBox>
                        )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value &&
                            context.props.selectedObject.item.landCategory && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.LAND_CATEGORY,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {context.props.selectedObject.item.landCategory
                                            ? `${LanguageService.getItemBySelectLanguage(
                                                  context.props.selectedObject.item.landCategory
                                                      .title,
                                                  context.props.language.languages,
                                                  true,
                                              )}`
                                            : LanguageService.getItemBySelectLanguage(
                                                  LanguageService.LANGUAGES_ITEMS.NO,
                                              )}
                                    </div>
                                </FlexBox>
                            )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.TYPE_OF_OWNERSHIP,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {context.props.selectedObject.item.typeOfOwnership
                                        ? `${LanguageService.getItemBySelectLanguage(
                                              context.props.selectedObject.item.typeOfOwnership
                                                  .title,
                                              context.props.language.languages,
                                              true,
                                          )}`
                                        : LanguageService.getItemBySelectLanguage(
                                              LanguageService.LANGUAGES_ITEMS.NO,
                                          )}
                                </div>
                            </FlexBox>
                        )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value &&
                            context.props.selectedObject.item.owner && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.OWNER,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.selectedObject.item.owner,
                                            context.props.language.languages,
                                            true,
                                        )}
                                    </div>
                                </FlexBox>
                            )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.CONTACT,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.contact,
                                        context.props.language.languages,
                                    )}
                                    {/* {defaultContact} */}
                                    <FlexBox
                                        row={'start ctr'}
                                        className={classnames('map-object-card-nn__phone-number')}
                                    >
                                        <ReactSVG
                                            svgClassName={classnames(
                                                'map-object-card-nn__phone-number-icon',
                                            )}
                                            path={'assets/images/svg/ic_hang_up.svg'}
                                        />
                                        {/* <div>{LanguageService.getItemBySelectLanguage(context.props.selectedObject.item.phone, context.props.language.languages)}</div> */}
                                        <div>{defaultPhone}</div>
                                    </FlexBox>
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                            TYPE_OBJECT.INVESTMENT_OBJECT.value,
                            TYPE_OBJECT.PROPERTY.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <AdditionalFieldsComponent
                                language={context.props.language}
                                selectedObject={context.props.selectedObject}
                            ></AdditionalFieldsComponent>
                        )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.INVESTMENT_OBJECT.value &&
                            context.props.selectedObject.item.sumInvestments &&
                            parseInt(context.props.selectedObject.item.sumInvestments, 10) && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.INVESTMENT_SIZE,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {`${UtilService.thousandSeparator(
                                            context.props.selectedObject.item.sumInvestments,
                                            3,
                                        )} 000 000 ₽`}
                                    </div>
                                </FlexBox>
                            )}
                        {LanguageService.getItemBySelectLanguage(
                            context.props.selectedObject.item.dopInfo,
                            context.props.language.languages,
                        ) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.ADD_INFO,
                                    )}
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.dopInfo,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[TYPE_OBJECT.TASED.value, TYPE_OBJECT.SEZ.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.RESIDENTS_COUNT,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.residentsCount,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[TYPE_OBJECT.TASED.value, TYPE_OBJECT.SEZ.value].includes(
                            context.props.selectedObject.item.type.value,
                        ) &&
                            context.parseRedirectLink(
                                LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.site,
                                    context.props.language.languages,
                                    true,
                                ),
                            ) && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.SITE,
                                        )}
                                        :
                                    </div>
                                    <div
                                        style={{ display: 'flex', flexWrap: 'wrap', gap: '0 20px' }}
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                            'object-card-data-block__href',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {(
                                            context.parseRedirectLink(
                                                LanguageService.getItemBySelectLanguage(
                                                    context.props.selectedObject.item.site,
                                                    context.props.language.languages,
                                                    true,
                                                ),
                                            ) || []
                                        ).map((n) => (
                                            <a
                                                key={n.title}
                                                href={n.link}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                {n.title}
                                            </a>
                                        ))}
                                    </div>
                                </FlexBox>
                            )}
                        {context.props.selectedObject.item.type.value ===
                            TYPE_OBJECT.PROPERTY.value && (
                            <div
                                className={classnames('body-1', 'object-info__button')}
                                onClick={context.onShowFullObjectInfoDialog}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.SHOW_FULL_OBJECT_INFO,
                                )}
                            </div>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.municipalAreas.find(
                                (item) =>
                                    item._id === context.props.selectedObject.item.municipalArea,
                            ) && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.MUNICIPALITY,
                                        )}
                                        :
                                    </div>
                                    <div
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            context.props.language.languages,
                                            context.props.municipalAreas.find(
                                                (item) =>
                                                    item._id ===
                                                    context.props.selectedObject.item.municipalArea,
                                            )?.title || '',
                                            true,
                                        )}
                                    </div>
                                </FlexBox>
                            )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.NEAREST_CITY,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.nearestCity,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .CREATE_DATE_OBJECT,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {context.props.selectedObject.item.createDateObject}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.VALIDITY_YEARS,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {context.props.selectedObject.item.validityYears}
                                </div>
                            </FlexBox>
                        )}
                        {/* {[TYPE_OBJECT.CLUSTER_DEVELOPMENT.value, TYPE_OBJECT.BUSINESS_INCUBATORS.value].includes(context.props.selectedObject.item.type.value) && (
                        <FlexBox flex className={classnames("object-card-data-block")}>
                            <div className={classnames("body-1", "object-card-data-block__title")} data-template={TemplateService.getTemplateAttribute()}>
                                {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TOTAL_AREA)}:
                            </div>
                            <div className={classnames("body-3", "object-card-data-block__value")} data-template={TemplateService.getTemplateAttribute()}>
                                {context.props.selectedObject.item.totalArea}
                            </div>
                        </FlexBox>
                    )} */}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.RENT_COST,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.rentCost,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .POSSIBILITY_PURCHASING,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.possibilityPurchasing ===
                                            true
                                            ? 'Да'
                                            : 'Нет',
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {/* {[TYPE_OBJECT.CLUSTER_DEVELOPMENT.value, TYPE_OBJECT.BUSINESS_INCUBATORS.value].includes(context.props.selectedObject.item.type.value) && (
                        <FlexBox flex className={classnames("object-card-data-block")}>
                            <div className={classnames("body-1", "object-card-data-block__title")} data-template={TemplateService.getTemplateAttribute()}>
                                {LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.INDUSTRY)}:
                            </div>
                            <div className={classnames("body-3", "object-card-data-block__value")} data-template={TemplateService.getTemplateAttribute()}>
                                {LanguageService.getItemBySelectLanguage(context.props.selectedObject.item.industry, context.props.language.languages, true)}
                            </div>
                        </FlexBox>
                    )} */}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.RESTRICTIONS,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.restrictions,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.SERVICES,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.services,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .ADDITIONAL_SERVICES,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.additionalServices,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.ADMINISTRATOR,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.administrator,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .ADDRESS_ADMINISTRATOR,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.addressAdministrator,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .CONTACT_ADMINISTRATOR,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.contactAdministrator,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TIME,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.time,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.selectedObject.item.taxes
                                .filter(
                                    (item: {
                                        name: { [x: string]: any };
                                        value: { [x: string]: any };
                                    }) => {
                                        const lang = LanguageService.getSelectLanguage();
                                        return item.name[lang.value] && item.value[lang.value];
                                    },
                                )
                                .map((item: { name: any; value: any }) => (
                                    <FlexBox
                                        flex
                                        className={classnames(
                                            'object-card-data-block',
                                            'has-href-link',
                                        )}
                                    >
                                        <pre
                                            className={classnames(
                                                'body-1',
                                                'object-card-data-block__title',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                item.name,
                                                context.props.language.languages,
                                                true,
                                            )}
                                            :
                                        </pre>
                                        <pre
                                            style={{ margin: '0' }}
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(
                                                    LanguageService.getItemBySelectLanguage(
                                                        item.value,
                                                        context.props.language.languages,
                                                        true,
                                                    ),
                                                    defaultPurifyOptions,
                                                ),
                                            }}
                                            className={classnames(
                                                'body-3',
                                                'object-card-data-block__value',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        />
                                    </FlexBox>
                                ))}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.props.selectedObject.item.features
                                .filter(
                                    (item: {
                                        name: { [x: string]: any };
                                        value: { [x: string]: any };
                                    }) => {
                                        const lang = LanguageService.getSelectLanguage();
                                        return item.name[lang.value] && item.value[lang.value];
                                    },
                                )
                                .map((item: { name: any; value: any }) => (
                                    <FlexBox
                                        flex
                                        className={classnames(
                                            'object-card-data-block',
                                            'has-href-link',
                                        )}
                                    >
                                        <pre
                                            className={classnames(
                                                'body-1',
                                                'object-card-data-block__title',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        >
                                            {LanguageService.getItemBySelectLanguage(
                                                item.name,
                                                context.props.language.languages,
                                                true,
                                            )}
                                            :
                                        </pre>
                                        <pre
                                            style={{ margin: '0' }}
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(
                                                    LanguageService.getItemBySelectLanguage(
                                                        item.value,
                                                        context.props.language.languages,
                                                        true,
                                                    ),
                                                    defaultPurifyOptions,
                                                ),
                                            }}
                                            className={classnames(
                                                'body-3',
                                                'object-card-data-block__value',
                                            )}
                                            data-template={TemplateService.getTemplateAttribute()}
                                        />
                                    </FlexBox>
                                ))}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .RESIDENT_CONDITION,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.residentCondition,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.MIN_INVEST_COST,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {context.props.selectedObject.item.minInvestCost}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.RESIDENTS_COUNT,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item.residentsCount,
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) &&
                            context.parseRedirectLink(
                                LanguageService.getItemBySelectLanguage(
                                    context.props.selectedObject.item.site,
                                    context.props.language.languages,
                                    true,
                                ),
                            ) && (
                                <FlexBox flex className={classnames('object-card-data-block')}>
                                    <div
                                        className={classnames(
                                            'body-1',
                                            'object-card-data-block__title',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {LanguageService.getItemBySelectLanguage(
                                            LanguageService.LANGUAGES_ITEMS.SITE,
                                        )}
                                        :
                                    </div>
                                    <div
                                        style={{ display: 'flex', flexWrap: 'wrap', gap: '0 20px' }}
                                        className={classnames(
                                            'body-3',
                                            'object-card-data-block__value',
                                            'object-card-data-block__href',
                                        )}
                                        data-template={TemplateService.getTemplateAttribute()}
                                    >
                                        {(
                                            context.parseRedirectLink(
                                                LanguageService.getItemBySelectLanguage(
                                                    context.props.selectedObject.item.site,
                                                    context.props.language.languages,
                                                    true,
                                                ),
                                            ) || []
                                        ).map((n) => (
                                            <a
                                                key={n.title}
                                                href={n.link}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                {n.title}
                                            </a>
                                        ))}
                                    </div>
                                </FlexBox>
                            )}
                        {[
                            TYPE_OBJECT.CLUSTER_DEVELOPMENT.value,
                            TYPE_OBJECT.BUSINESS_INCUBATORS.value,
                        ].includes(context.props.selectedObject.item.type.value) && (
                            <FlexBox flex className={classnames('object-card-data-block')}>
                                <div
                                    className={classnames(
                                        'body-1',
                                        'object-card-data-block__title',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                                            .AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
                                    )}
                                    :
                                </div>
                                <div
                                    className={classnames(
                                        'body-3',
                                        'object-card-data-block__value',
                                    )}
                                    data-template={TemplateService.getTemplateAttribute()}
                                >
                                    {LanguageService.getItemBySelectLanguage(
                                        context.props.selectedObject.item
                                            .availabilityFreeCustomZoneRegime === true
                                            ? 'Да'
                                            : 'Нет',
                                        context.props.language.languages,
                                        true,
                                    )}
                                </div>
                            </FlexBox>
                        )}
                        {context.props.selectedObject.item.municipalAreaContacts &&
                        context.props.selectedObject.item.municipalAreaContacts.length ? (
                            <div style={{ marginTop: '10px' }}>
                                {context.props.selectedObject.item.municipalAreaContacts.map(
                                    (contact: {
                                        id: string | number | undefined;
                                        post: any;
                                        photo: any;
                                        name: any;
                                        phone: any;
                                        email: any;
                                    }) => (
                                        <FlexBox
                                            style={{
                                                padding: '5px',
                                            }}
                                            row='start center'
                                            key={contact.id}
                                            className={classnames('object-card-data-block')}
                                        >
                                            <FlexBox column='start' style={{ gap: '10px' }}>
                                                <FlexBox>
                                                    <div
                                                        className={classnames(
                                                            'body-3 object-card-data-block__value',
                                                        )}
                                                        style={{ textDecoration: 'underline' }}
                                                        data-template='nn-template'
                                                    >
                                                        {LanguageService.getItemBySelectLanguage(
                                                            contact.post,
                                                        )}
                                                    </div>
                                                </FlexBox>
                                                <FlexBox row='start center' style={{ gap: '10px' }}>
                                                    <FlexBox>
                                                        <img
                                                            style={{
                                                                width: '100px',
                                                                height: '100px',
                                                            }}
                                                            src={getImageUrl(
                                                                decodeURI(
                                                                    `${globalConfig.api.replace(
                                                                        '/api',
                                                                        '',
                                                                    )}/static/${contact.photo}`,
                                                                ),
                                                            )}
                                                            onError={(e) => {
                                                                e.currentTarget.src =
                                                                    'assets/images/no-image.png';
                                                            }}
                                                            alt=''
                                                        />
                                                    </FlexBox>
                                                    <FlexBox column='start' style={{ gap: '5px' }}>
                                                        <FlexBox>
                                                            {/* <div className={classnames("body-1 object-card-data-block__title")} data-template="nn-template">{LanguageService.getItemBySelectLanguage('ФИО')}</div> */}
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.name,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                        <FlexBox>
                                                            {/* <div className={classnames("body-1 object-card-data-block__title")} data-template="nn-template">{LanguageService.getItemBySelectLanguage('Тел.')}</div> */}
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    'Тел.',
                                                                )}{' '}
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.phone,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                        <FlexBox>
                                                            {/* <div className={classnames("body-1 object-card-data-block__title")} data-template="nn-template">{LanguageService.getItemBySelectLanguage('Почта')}</div> */}
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    'Почта',
                                                                )}{' '}
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.email,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                    </FlexBox>
                                                </FlexBox>
                                            </FlexBox>
                                        </FlexBox>
                                    ),
                                )}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                </div>
            )}

        {!context.props.selectedObject &&
            !!context.props.selectedMunicipalArea &&
            (context.widthMD() || context.props.showFullInfoMarkerMobile) && (
                <div
                    className={classnames(
                        'map-object-card-nn-wrapper',
                        {
                            'map-object-card-nn-wrapper--mobile-view':
                                context.props.showFullInfoMarkerMobile &&
                                !!context.props.selectedMunicipalArea &&
                                !context.widthMD(),
                        },
                        {
                            'map-object-card-nn-wrapper--left-view': context.props.leftView,
                        },
                    )}
                >
                    <div className={classnames('map-object-card-nn')}>
                        <FlexBox
                            row={'sb ctr'}
                            className={classnames(
                                'object-card-data-block',
                                'map-object-card-nn__header',
                            )}
                        >
                            <div
                                className={classnames('title', 'map-object-card-nn__category')}
                                data-template={TemplateService.getTemplateAttribute()}
                                title={LanguageService.getItemBySelectLanguage(
                                    context.props.selectedMunicipalArea.title,
                                    context.props.language.languages,
                                )}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    context.props.selectedMunicipalArea.title,
                                    context.props.language.languages,
                                    true,
                                )}
                            </div>
                            <ReactSVG
                                className={'map-object-card-nn__close-icon'}
                                path={'assets/images/svg/settings/ic_filter_clear.svg'}
                                onClick={() => context.props.closeFullInfoMarkerMobile()}
                            />
                        </FlexBox>

                        {context.props.selectedMunicipalArea.areaContacts &&
                        context.props.selectedMunicipalArea.areaContacts.length ? (
                            <div>
                                {context.props.selectedMunicipalArea.areaContacts.map(
                                    (contact: {
                                        id: string | number | undefined;
                                        post: any;
                                        photo: any;
                                        name: any;
                                        phone: any;
                                        email: any;
                                    }) => (
                                        <FlexBox
                                            style={{
                                                padding: '5px',
                                            }}
                                            row='start center'
                                            key={contact.id}
                                            className={classnames('object-card-data-block')}
                                        >
                                            <FlexBox column='start' style={{ gap: '10px' }}>
                                                <FlexBox>
                                                    <div
                                                        className={classnames(
                                                            'body-3 object-card-data-block__value',
                                                        )}
                                                        style={{ textDecoration: 'underline' }}
                                                        data-template='nn-template'
                                                    >
                                                        {LanguageService.getItemBySelectLanguage(
                                                            contact.post,
                                                        )}
                                                    </div>
                                                </FlexBox>
                                                <FlexBox row='start center' style={{ gap: '10px' }}>
                                                    <FlexBox>
                                                        <img
                                                            style={{
                                                                width: '100px',
                                                                height: '100px',
                                                                objectFit: 'cover',
                                                            }}
                                                            onError={(e) => {
                                                                e.currentTarget.src =
                                                                    'assets/images/no-image.png';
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
                                                        />
                                                    </FlexBox>
                                                    <FlexBox column='start' style={{ gap: '5px' }}>
                                                        <FlexBox>
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.name,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                        <FlexBox>
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    'Тел.',
                                                                )}{' '}
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.phone,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                        <FlexBox>
                                                            <div
                                                                className={classnames(
                                                                    'body-3 object-card-data-block__value',
                                                                )}
                                                                data-template='nn-template'
                                                            >
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    'Почта',
                                                                )}{' '}
                                                                {LanguageService.getItemBySelectLanguage(
                                                                    contact.email,
                                                                )}
                                                            </div>
                                                        </FlexBox>
                                                    </FlexBox>
                                                </FlexBox>
                                            </FlexBox>
                                        </FlexBox>
                                    ),
                                )}
                            </div>
                        ) : (
                            <div
                                className={classnames(
                                    'object-card-data-block body-4 object-card-data-block__button-wrap',
                                )}
                                data-template='nn-template'
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    'Контакты территориальных менеджеров отсутствуют',
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
    </>
);

const objectPropIcon = (iconPath: string, value: boolean) => (
    <FlexBox
        row={'ctr'}
        className={classnames('object-prop-icon', {
            'object-prop-icon--fill':
                value && !['Отсутствует', 'Not availible', 'Not available'].includes(String(value)),
        })}
    >
        <ReactSVG path={iconPath} />
        <FlexBox
            row={'ctr'}
            className={classnames('object-prop-icon__flag', {
                'object-prop-icon__flag--fill':
                    value &&
                    !['Отсутствует', 'Not availible', 'Not available'].includes(String(value)),
            })}
        >
            <ReactSVG
                path={`assets/images/svg/${
                    value &&
                    !['Отсутствует', 'Not availible', 'Not available'].includes(String(value))
                        ? 'ic_object_prop_check'
                        : 'ic_object_prop_cross'
                }.svg`}
            />
        </FlexBox>
    </FlexBox>
);

export default objectCardTemplate;
