import classnames from 'classnames';
import React from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'react-toastify';
import { WsReactBaseComponent, WsReactBaseService } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import ReactSVG from 'react-svg';
import { TemplateService } from '../../../Global/services/templateService';
import { isMobile } from 'react-device-detect';

class SharedLinkComponent extends WsReactBaseComponent {
    constructor(props) {
        super(props);
    }

    get isCard() {
        return this.props.link.includes('card') && this.props.link.includes('true');
    }

    get shareData() {
        return {
            url: this.props.link,
        };
    }

    componentDidMount() {
        this.handleShareAPI();
    }
    /**
     * Уведомить о успешном копировании ссылки
     */
    showSuccessCopy() {
        WsReactBaseService.showToast(
            toast.success(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.LINK_SUCCESS_MESSAGE,
                ),
            ),
        );
        this.props.closeCallback();
    }

    handleShareAPI = () => {
        if (!window.navigator.share || !isMobile) return;
        window.navigator.share(this.shareData);
    };

    handleShareVK = () => {
        const vkLink = document.createElement('a');
        vkLink.target = '_blank';
        vkLink.href = `https://vk.com/share.php?url=${encodeURIComponent(this.shareData.url)}`;
        vkLink.click();
    };

    handleShareTG = () => {
        const vkLink = document.createElement('a');
        vkLink.target = '_blank';
        vkLink.href = `https://t.me/share/url?url=${encodeURIComponent(this.shareData.url)}`;
        vkLink.click();
    };

    render() {
        return (
            <div>
                <div className={classnames('map-shared-back')} onClick={this.props.closeCallback} />
                <FlexBox
                    column='start center'
                    className={classnames('map-shared-info')}
                    dataTemplate={TemplateService.getTemplateAttribute()}
                >
                    <FlexBox
                        row='start center'
                        className={classnames('map-shared-info__title-wrap')}
                        dataTemplate={TemplateService.getTemplateAttribute()}
                    >
                        <FlexBox
                            flex={true}
                            className={classnames('body-1', 'map-shared-info__title-wrap--title')}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                this.isCard
                                    ? LanguageService.LANGUAGES_ITEMS.LINK_TITLE_CARD
                                    : LanguageService.LANGUAGES_ITEMS.LINK_TITLE,
                            )}
                        </FlexBox>
                        <i
                            className={classnames(
                                'material-icons',
                                'pointer',
                                'map-shared-info__title-wrap--close',
                            )}
                            onClick={this.props.closeCallback}
                        >
                            close
                        </i>
                    </FlexBox>
                    <div
                        className={classnames('body-1', 'map-shared-info__link')}
                        data-template={TemplateService.getTemplateAttribute()}
                    >
                        <p>{this.props.link}</p>
                    </div>
                    <FlexBox className='map-shared-info__action' row={'space-between center'}>
                        <CopyToClipboard
                            text={this.props.link}
                            onCopy={() => this.showSuccessCopy()}
                        >
                            <FlexBox
                                className={classnames('body-2', 'map-shared-info__action-text')}
                                row={'center center'}
                                dataTemplate={TemplateService.getTemplateAttribute()}
                            >
                                {LanguageService.getItemBySelectLanguage(
                                    LanguageService.LANGUAGES_ITEMS.LINK_COPY,
                                )}
                                {<ReactSVG path={'/assets/images/svg/arrow45deg.svg'} />}
                            </FlexBox>
                        </CopyToClipboard>
                        <FlexBox row='center center'>
                            <ReactSVG
                                className='map-shared-info__action-text'
                                path={'/assets/images/svg/VK.svg'}
                                onClick={this.handleShareVK}
                            />
                            <ReactSVG
                                className='map-shared-info__action-text'
                                path={'/assets/images/svg/TG.svg'}
                                onClick={this.handleShareTG}
                            />
                        </FlexBox>
                    </FlexBox>
                </FlexBox>
            </div>
        );
    }
}

export default SharedLinkComponent;
