/*eslint no-magic-numbers: [2, { "ignore": [500, 0, -1, 1] }]*/

import $ from 'jquery';
import { LanguageService } from '../../Global/services/languageService';

export class MapService {
    static INIT_START_LEFT_VIEW = false;
    static LAYER_SELECTED_HOVER = false;
    static LAYER_SELECTED_TIME = null;
    static LAYER_SELECTED_TIMEOUT = 500;
    static LAYER_SELECTED_TIMER = null;
    static ALL_LAYER_SELECTED_HOVER = false;
    static ALL_LAYER_SELECTED_TIME = null;
    static ALL_LAYER_SELECTED_TIMEOUT = 500;
    static ALL_LAYER_SELECTED_TIMER = null;
    static COVERAGE_LAYER_SELECTED_HOVER = false;
    static COVERAGE_LAYER_SELECTED_TIME = null;
    static COVERAGE_LAYER_SELECTED_TIMEOUT = 500;
    static COVERAGE_LAYER_SELECTED_TIMER = null;

    /**
     * Инициализируем нужное нам поведение скрытого левого меню
     */
    static initLeftViewFilter() {
        if (MapService.INIT_START_LEFT_VIEW) {
            return;
        }
        $('.main-wrap').off('mousemove');
        MapService.INIT_START_LEFT_VIEW = true;
        let parents = $('.categories-filter-item__category-item--max');
        for (let i = 0; i < parents.length; i++) {
            $(parents[i]).on('mouseenter', () => MapService.openChildHoverWrap(parents[i], i));
        }
    }

    /**
     * Открываем блок с дочерними элементами
     * @param {*} parent
     */
    static openChildHoverWrap(parent, index) {
        let newChild = $(parent).find('.categories-filter-item__hover-child-wrap');
        if (!newChild.length) {
            return;
        }
        $('body > .categories-filter-item__hover-child-wrap--' + index).remove();
        newChild.addClass('categories-filter-item__hover-child-wrap--' + index);
        $('body').append(newChild);
        newChild.show();
        MapService.setPositionChildWrap(parent, newChild);
        MapService.checkMouseMoveOnParentAndChild(parent, newChild, index);
    }

    /**
     * Закрываем блок с дочерними элементами
     * @param {*} parent
     */
    static closeChildHoverWrap(parent, index) {
        let oldChild = $('body > .categories-filter-item__hover-child-wrap--' + index);
        $('body > .categories-filter-item__hover-child-wrap--' + index).remove();
        $(parent).append(oldChild);
        oldChild.hide();
    }

    /**
     * Ставим блок на правильное место
     * @param {*} parent
     * @param {*} childWrap
     */
    static setPositionChildWrap(parent, childWrap) {
        let offSetParent = $(parent).offset();
        let leftChild = offSetParent.left + $(parent).outerWidth();
        let deltaTop = 30;
        let topChild = offSetParent.top - deltaTop;
        if (topChild + $(childWrap).outerHeight() > $(window).height()) {
            topChild = $(window).height() - $(childWrap).outerHeight();
        }
        if ($(childWrap).outerHeight() <= $(parent).outerHeight() + deltaTop) {
            topChild = offSetParent.top;
        }
        $(childWrap).css({
            top: topChild + 'px',
            left: leftChild + 'px',
        });
    }

    /**
     * Надо скрыть дочерний блок, когда мышка уйдёт и с родителя и с дочернего блока
     * @param {*} parent
     * @param {*} childWrap
     */
    static checkMouseMoveOnParentAndChild(parent, childWrap, index) {
        $('.main-wrap').on('mousemove', (e) => {
            if (
                parent !== e.target &&
                (!$(parent)[0] || !$(parent)[0].contains(e.target)) &&
                childWrap !== e.target &&
                (!$(childWrap)[0] || !$(childWrap)[0].contains(e.target))
            ) {
                MapService.closeChildHoverWrap(parent, index);
            }
        });
    }

    /**
     * навесить обработчик события hover на кнопочку выбора загруженых слоёв
     * @param {*} callback
     */
    static hoverAllLayer(callback) {
        let hoverCallback = () => {
            MapService.ALL_LAYER_SELECTED_HOVER = true;
            MapService.ALL_LAYER_SELECTED_TIME = new Date().getTime();
            callback(false);
        };
        let unHoverCallback = () => {
            MapService.ALL_LAYER_SELECTED_TIMER = null;
            MapService.ALL_LAYER_SELECTED_TIMER = window.setTimeout(() => {
                if (
                    !!MapService.ALL_LAYER_SELECTED_TIME &&
                    MapService.ALL_LAYER_SELECTED_TIME + MapService.ALL_LAYER_SELECTED_TIMEOUT <=
                        new Date().getTime()
                ) {
                    MapService.ALL_LAYER_SELECTED_HOVER = false;
                    MapService.ALL_LAYER_SELECTED_TIME = null;
                    callback(true);
                }
            }, MapService.ALL_LAYER_SELECTED_TIMEOUT);
        };
        $('.all-layer-selected').on('mouseleave', unHoverCallback);
        $('.all-layer-selected__items-wrap').on('mouseleave', unHoverCallback);
        $('.all-layer-selected').on('mouseenter', hoverCallback);
        $('.all-layer-selected__items-wrap').on('mouseenter', hoverCallback);
    }

    /**
     * навесить обработчик события hover на кнопочку выбора слоёв
     * @param {*} callback
     */
    static hoverLayer(callback) {
        let hoverCallback = () => {
            MapService.LAYER_SELECTED_HOVER = true;
            MapService.LAYER_SELECTED_TIME = new Date().getTime();
            callback(false);
        };
        let unHoverCallback = () => {
            MapService.LAYER_SELECTED_TIMER = null;
            MapService.LAYER_SELECTED_TIMER = window.setTimeout(() => {
                if (
                    !!MapService.LAYER_SELECTED_TIME &&
                    MapService.LAYER_SELECTED_TIME + MapService.LAYER_SELECTED_TIMEOUT <=
                        new Date().getTime()
                ) {
                    MapService.LAYER_SELECTED_HOVER = false;
                    MapService.LAYER_SELECTED_TIME = null;
                    callback(true);
                }
            }, MapService.LAYER_SELECTED_TIMEOUT);
        };
        $('.layer-selected').on('mouseleave', unHoverCallback);
        $('.layer-selected__items-wrap').on('mouseleave', unHoverCallback);
        $('.layer-selected').on('mouseenter', hoverCallback);
        $('.layer-selected__items-wrap').on('mouseenter', hoverCallback);
    }

    /**
     * навесить обработчик события hover на кнопочку выбора слоёв
     * @param {*} callback
     */
    static hoverCoverageLayer(callback) {
        let hoverCallback = () => {
            MapService.COVERAGE_LAYER_SELECTED_HOVER = true;
            MapService.COVERAGE_LAYER_SELECTED_TIME = new Date().getTime();
            callback(false);
        };
        let unHoverCallback = () => {
            MapService.COVERAGE_LAYER_SELECTED_TIMER = null;
            MapService.COVERAGE_LAYER_SELECTED_TIMER = window.setTimeout(() => {
                if (
                    !!MapService.COVERAGE_LAYER_SELECTED_TIME &&
                    MapService.COVERAGE_LAYER_SELECTED_TIME +
                        MapService.COVERAGE_LAYER_SELECTED_TIMEOUT <=
                        new Date().getTime()
                ) {
                    MapService.COVERAGE_LAYER_SELECTED_HOVER = false;
                    MapService.COVERAGE_LAYER_SELECTED_TIME = null;
                    callback(true);
                }
            }, MapService.COVERAGE_LAYER_SELECTED_TIMEOUT);
        };
        $('.coverage-layer-selected').on('mouseleave', unHoverCallback);
        $('.coverage-layer-selected__items-wrap').on('mouseleave', unHoverCallback);
        $('.coverage-layer-selected').on('mouseenter', hoverCallback);
        $('.coverage-layer-selected__items-wrap').on('mouseenter', hoverCallback);
    }

    /**
     * Показать тултип на маркере
     * @param {*} markerObj
     */
    static showTooltip(markerObj, languages) {
        let marker = $('.main-page__map-marker-custom--' + markerObj.id);
        let offset = marker.offset();
        let tooltip = $('.main-page__map-marker-tooltip');
        tooltip.html(LanguageService.getItemBySelectLanguage(markerObj.title, languages));
        tooltip.css({
            top: offset.top + 'px',
            left: offset.left + marker.outerWidth() + 'px',
            display: 'block',
        });
    }

    /**
     * Скрыть тултип на маркере
     // * @param _markerObj
     */
    static hideTooltip() {
        let tooltip = $('.main-page__map-marker-tooltip');
        tooltip.css({
            display: 'none',
        });
        tooltip.html('');
    }

    /**
     * Получить миллионы или миллиарды
     * @param {*} amountFinancing
     */
    static amountFinancing(amountFinancing) {
        if (!amountFinancing) {
            return {
                count: 0,
                isBill: false,
            };
        }
        const dex = 10;
        const border = 1000;
        let number = parseFloat(amountFinancing, dex);
        if (!number) {
            return {
                count: 0,
                isBill: false,
            };
        }
        if (number >= border) {
            return {
                count: number / border,
                isBill: true,
            };
        }
        return {
            count: number,
            isBill: false,
        };
    }
}
