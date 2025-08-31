import classnames from 'classnames';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { TemplateService } from '../../../Global/services/templateService';
import { MapObject } from '../../models/mapObject';
// import CATEGORY_TASED from '../../../assets/images/svg/Icon_CATEGORY_TASED.svg';
// import CATEGORY_71 from '../../../assets/images/svg/Icon_CATEGORY_71.svg';

const markerTemplate = ({ mapObj, isActive }: { mapObj: MapObject; isActive?: boolean }) => {
    if (!mapObj.category) {
        return '';
    }

    return renderToString(
        <div
            className={classnames(
                'main-page__map-marker-icon',
                'main-page__map-marker-custom',
                { 'main-page__map-marker-custom--selected': isActive },
                'main-page__map-marker-icon--with-background',
                'categories-filter-item__category-icon',
                'categories-filter-item__category-icon--selected',
            )}
            dangerouslySetInnerHTML={{
                __html: mapObj.category.type ? mapObj.category.type.iconFile : undefined,
            }}
            data-template={TemplateService.getTemplateAttribute()}
        />,
    );
};

export default markerTemplate;
