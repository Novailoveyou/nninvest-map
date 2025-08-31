import React from 'react';
import { renderToString } from 'react-dom/server';
import { iconsMap } from '../../enums/icons';

interface CategoryGroupType {
    count: number;
    category: string;
    icon: string;
    color: string;
}
const InvestClusterHintTemplate = (
    geoObjects: Array<{
        properties: { category: string; icon: string };
        options: { iconColor: string };
    }>,
) => {
    const categoryGroups = Object.values(
        geoObjects.reduce((acc: { [key: string]: CategoryGroupType }, item) => {
            if (acc[item.properties.category]) {
                acc[item.properties.category].count++;
            } else {
                acc[item.properties.category] = {
                    count: 1,
                    category: item.properties.category,
                    icon: item.properties.icon,
                    color: item.options.iconColor,
                };
            }
            return acc;
        },                {}),
    );
    return renderToString(
        <div className='invest-cluster__hint'>
            {categoryGroups.map((item) => (
                <div key={item.category} className='invest-cluster__hint-item'>
                    <div
                        className='invest-cluster__hint-icon'
                        style={{ color: item.color }}
                        dangerouslySetInnerHTML={{ __html: iconsMap[item.icon || 'default.svg'] }}
                    />
                    <div className='invest-cluster__hint-category'>{item.category}</div>
                    <div className='invest-cluster__hint-count'>{item.count}</div>
                </div>
            ))}
        </div>,
    );
};

export default InvestClusterHintTemplate;
