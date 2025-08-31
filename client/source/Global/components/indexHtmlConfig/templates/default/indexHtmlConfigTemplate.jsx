import * as React from 'react';
import { Helmet } from 'react-helmet';
import { TemplateService } from '../../../../services/templateService';

const indexHtmlConfigTemplate = () => (
    <Helmet>
        <link
            rel='shortcut icon'
            type='image/x-icon'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='57x57'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='114x114'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='72x72'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='144x144'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='60x60'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='120x120'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='76x76'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
        <link
            rel='shortcut icon'
            type='image/x-icon'
            sizes='152x152'
            href={TemplateService.getTemplateString(TemplateService.config.FAVICON_BASE64.value)}
        />
    </Helmet>
);

export default indexHtmlConfigTemplate;
