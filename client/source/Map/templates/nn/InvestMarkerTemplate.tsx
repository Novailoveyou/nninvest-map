import classnames from 'classnames';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { iconsMap } from '../../enums/icons';

const InvestMarkerTemplate = ({ icon, isActive }: { icon: string; isActive?: boolean }) => {
    return renderToString(
        <div
            className={classnames('invest-marker', { 'invest-marker--active': isActive })}
            dangerouslySetInnerHTML={{ __html: iconsMap[icon || 'default.svg'] }}
        />,
    );
};

export default InvestMarkerTemplate;
