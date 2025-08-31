import classnames from 'classnames';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MapObject } from '../../models/mapObject';

const markerTemplate = (mapObj: MapObject) => {
    if (!mapObj.category) {
        return '';
    }

    return renderToString(
        <>
            <div
                className={classnames(
                    'main-page__map-marker-icon',
                    'main-page__map-marker-icon--with-background',
                    'categories-filter-item__category-icon',
                    'categories-filter-item__category-icon--selected',
                )}
                style={{ color: `${mapObj.category.color} !important` }}
                dangerouslySetInnerHTML={{
                    __html: mapObj.category.type.iconFile,
                }}
            />
            <div className={classnames('main-page__map-marker-custom--border')} />
            <div
                className={classnames('main-page__map-marker-triangle-wrapper')}
                style={{ flexDirection: 'row', justifyContent: 'center' }}
            >
                <div className={classnames('main-page__map-marker-triangle-border')} />
                <div
                    className={classnames('main-page__map-marker-triangle')}
                    style={{
                        borderColor: `${mapObj.category.color} transparent transparent transparent`,
                    }}
                />
            </div>
        </>,
    );
};

export default markerTemplate;
