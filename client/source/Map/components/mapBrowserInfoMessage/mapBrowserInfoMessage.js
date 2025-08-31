import classnames from 'classnames';
import { detect } from 'detect-browser';
import { values } from 'lodash';
import React from 'react';
import { WsReactBaseComponent } from 'ws-react-base-components';

class MapBrowserInfoMessage extends WsReactBaseComponent {
    constructor(props) {
        super(props);
        this.state = {
            showCheck: false,
        };
    }

    UNSAFE_componentWillMount() {
        this.checkBrowser();
    }

    /**
     * Проверить браузер
     */
    checkBrowser() {
        const browser = detect();
        let browsers = {
            edge: {
                name: 'edge',
                find: false,
            },
            ie: {
                name: 'ie',
                find: false,
            },
        };
        for (let key in browsers) {
            if (browsers[key].name === browser.name) {
                browsers[key].find = true;
            }
        }
        let find = !!values(browsers).filter((item) => item.find).length;
        if (find) {
            this.toggleBrowserInfo();
        }
    }

    /**
     * Показать информацию о браузере
     */
    toggleBrowserInfo() {
        this.setState({ showCheck: !this.state.showCheck });
    }

    render() {
        return (
            <div>
                {!!this.state.showCheck && (
                    <div
                        className={classnames('browser-message__check-browser')}
                        onClick={() => this.toggleBrowserInfo()}
                    >
                        <i
                            className={classnames('material-icons', 'pointer')}
                            onClick={() => this.toggleBrowserInfo()}
                        >
                            close
                        </i>
                        <div className={classnames('main-wrap__check-browser--title')}>
                            Внимание!
                        </div>
                        Чтобы приложение работало быстрее, рекомендуем использовать браузер Google
                        Chrome
                    </div>
                )}
            </div>
        );
    }
}

export default MapBrowserInfoMessage;
