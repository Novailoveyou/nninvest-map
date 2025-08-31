/*global ymaps*/

import classnames from 'classnames';
import React from 'react';
import { MapParentComponent } from '../../Map/components/mapParentComponent/mapParentComponent';
import { mapParentActionTemplate } from '../../Map/components/mapParentComponent/template/mapParentActionTemplate';
import { VISUAL_TYPE_OBJECT } from '../../Map/enums/visualTypeObject';
// import { MapService } from "../../Map/service/mapService";

/**
 * Компонент редактирования данных объекта на карте
 */
export class MapEdit extends MapParentComponent {
    constructor(props) {
        super(props);

        this.state = {
            openLayerSelected: false,
            openAllLayerSelected: false,
            disabledZoomIn: false,
            disabledZoomOut: false,
            point: null,
            line: null,
            polygon: null,
        };

        this.DEFAULT_WEIGHT = 3;
        this.DEFAULT_COLOR = '#00FF00';
    }

    componentDidMount() {
        super.componentDidMount();
        //this.createObject();
        this.renderObject(
            !!this.props.coords &&
                !!this.props.coords.length &&
                !!this.props.coords[0] &&
                !!this.props.coords[0].length
                ? this.props.coords[0]
                : undefined,
            true,
        );
        if (!this.props.disabled) {
            this.map.events.add('click', (e) => {
                const coords = e.get('coords');
                if (this.props.typeObject.value === VISUAL_TYPE_OBJECT.POINT.value) {
                    this.renderObject([{ latitude: coords[0], longitude: coords[1] }]);
                }
                if (
                    this.props.typeObject.value === VISUAL_TYPE_OBJECT.LINE.value &&
                    !this.state.line
                ) {
                    this.renderObject([{ latitude: coords[0], longitude: coords[1] }]);
                }
                if (
                    this.props.typeObject.value === VISUAL_TYPE_OBJECT.POLYGON.value &&
                    !this.state.polygon
                ) {
                    this.renderObject([{ latitude: coords[0], longitude: coords[1] }]);
                }
            });
        }
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps.typeObject !== this.props.typeObject) {
            this.clearMap();
        }
        if (newProps.category !== this.props.category || newProps.type !== this.props.type) {
            this.updateCategoryMap(newProps.category, newProps.type);
        }
        if (newProps.color !== this.props.color) {
            this.updateColor(newProps.color);
        }
        if (newProps.weight !== this.props.weight) {
            this.updateWeight(newProps.weight);
        }
        if (!newProps.coords.length && newProps.coords !== this.props.coords) {
            this.clearMap();
        }
        if (
            newProps.coords !== this.props.coords &&
            !this.props.coords.length &&
            ((newProps.typeObject.value === VISUAL_TYPE_OBJECT.POLYGON.value &&
                !this.state.polygon) ||
                (newProps.typeObject.value === VISUAL_TYPE_OBJECT.LINE.value && !this.state.line) ||
                (newProps.typeObject.value === VISUAL_TYPE_OBJECT.POINT.value && !this.state.point))
        ) {
            this.renderObject(newProps.coords[0], true);
        }
    }

    removeMarker() {
        if (this.state.point.marker && !this.props.disabled) {
            this.showConfirmModal(
                'Удаление маркера',
                'Вы действительно хотите удалить этот маркер?',
                'Удалить',
                'Отмена',
                () => {
                    this.editObjectCollectionYandex.remove(this.state.point.marker);
                    this.setState({ point: null });
                    this.props.updateCoordsHandler([]);
                },
            );
        }
    }

    removeLine() {
        if (this.state.line.line && !this.props.disabled) {
            this.showConfirmModal(
                'Удаление линии',
                'Вы действительно хотите удалить эту линию?',
                'Удалить',
                'Отмена',
                () => {
                    this.editObjectCollectionYandex.remove(this.state.line.line);
                    this.setState({ line: null });
                    this.props.updateCoordsHandler([]);
                },
            );
        }
    }

    removePolygon() {
        if (this.state.polygon.polygon && !this.props.disabled) {
            this.showConfirmModal(
                'Удаление полигона',
                'Вы действительно хотите удалить этот полигон?',
                'Удалить',
                'Отмена',
                () => {
                    this.editObjectCollectionYandex.remove(this.state.polygon.polygon);
                    this.setState({ polygon: null });
                    this.props.updateCoordsHandler([]);
                },
            );
        }
    }

    /**
     * Создать маркер для объекта карты
     */
    createMarker(coords) {
        //let point = this.state.point;
        return new ymaps.Placemark(
            [coords[0].latitude, coords[0].longitude],
            {
                hasBaloon: false,
                hintContent: '',
            },
            {
                iconLayout: ymaps.templateLayoutFactory.createClass(
                    this.getMarkerTemplate({
                        mapObj: { category: this.props.category, type: this.props.type },
                        isActive: true,
                    }),
                ),
                iconImageSize: [36, 36],
                iconImageOffset: [-18, -18],
                draggable: !this.props.disabled,
                // Определим интерактивную область над картинкой.
                iconShape: {
                    type: 'Circle',
                    coordinates: [0, 0],
                    radius: 18,
                },
                hideIconOnBalloonOpen: false,
            },
        );
    }

    /**
     * Создать линию для объекта карты
     */
    createLine(coords) {
        return new ymaps.Polyline(
            coords
                .map((coord) =>
                    coord.latitude && coord.longitude ? [coord.latitude, coord.longitude] : null,
                )
                .filter((el) => !!el),
            {},
            {
                strokeColor: this.props.color || this.DEFAULT_COLOR,
                strokeStyle: 'solid',
                strokeWidth: this.props.weight ? this.props.weight.value : this.DEFAULT_WEIGHT,
                editorMinPoints: 0,
                editorMaxPoints: 1000,
                editorDrawingCursor: 'crosshair',
                editorUseAutoPanInDrawing: false,
                editorUseMapMarginInDrawing: false,
                editorMenuManager: (items) => {
                    items = items.filter((n) => n.id !== 'addInterior');
                    items.push({
                        id: 'removeLine',
                        title: 'Удалить линию',
                        onClick: this.removeLine.bind(this),
                    });
                    return items;
                },
            },
        );
    }

    /**
     * Создать полигон для объекта карты
     */
    createPolygon(coords) {
        return new ymaps.Polygon(
            [
                coords
                    .map((coord) =>
                        coord.latitude && coord.longitude
                            ? [coord.latitude, coord.longitude]
                            : null,
                    )
                    .filter((el) => !!el),
            ],
            {},
            {
                //mapObj.color ? mapObj.color : mapObj.category.color ||
                fillColor: this.props.color || this.DEFAULT_COLOR,
                // Цвет обводки.
                strokeColor: this.props.color || this.DEFAULT_COLOR,
                fillOpacity: 0.5,
                strokeStyle: 'solid',
                // Ширина обводки.
                strokeWidth: this.props.weight ? this.props.weight.value : this.DEFAULT_WEIGHT,
                editorMinPoints: 0,
                editorMaxPoints: 1000,
                editorDrawingCursor: 'crosshair',
                editorUseAutoPanInDrawing: false,
                editorUseMapMarginInDrawing: false,
                editorMenuManager: (items) => {
                    items = items.filter((n) => n.id !== 'addInterior');
                    items.push({
                        id: 'removePolygon',
                        title: 'Удалить полигон',
                        onClick: this.removePolygon.bind(this),
                    });
                    return items;
                },
            },
        );
    }

    /**
     * Обновляем координаты
     */
    updateCoords(newCoords) {
        if (!this.props.disabled) {
            this.props.updateCoordsHandler(newCoords.length ? [newCoords] : []);
        }
    }

    /**
     * Рисуем на карте объект, если он уже есть
     */
    renderObject(coords, isFitBouds) {
        if (!(coords && coords.length)) return;
        if (this.props.typeObject.value === VISUAL_TYPE_OBJECT.POINT.value) {
            this.renderPoint(coords, isFitBouds);
        }
        if (this.props.typeObject.value === VISUAL_TYPE_OBJECT.LINE.value) {
            this.renderLine(coords, isFitBouds);
        }
        if (this.props.typeObject.value === VISUAL_TYPE_OBJECT.POLYGON.value) {
            this.renderPolygon(coords, isFitBouds);
        }
    }

    /**
     * Очищаем карту
     */
    clearMap() {
        this.editObjectCollectionYandex.removeAll();
        this.setState(
            {
                point: null,
                line: null,
                polygon: null,
            },
            () => this.renderObject(),
        );
        //this.mapInit(this.saveParams);
    }

    /**
     * Обновляем карту
     */
    updateCategoryMap(category, type) {
        if (this.props.typeObject.value === VISUAL_TYPE_OBJECT.POINT.value) {
            if (this.state.point) {
                let point = this.state.point;
                point.category = category;
                this.setState({ point: point }, () => {
                    this.state.point.marker.options.set(
                        'iconLayout',
                        ymaps.templateLayoutFactory.createClass(
                            this.getMarkerTemplate({
                                mapObj: { ...this.state.point, type: type },
                                isActive: true,
                            }),
                        ),
                    );
                });
            }
        }
    }

    /**
     * Обновляем цвет линии
     */
    updateColor(color) {
        if (
            this.props.typeObject.value === VISUAL_TYPE_OBJECT.LINE.value &&
            this.map._editablePolylines
        ) {
            this.state.line.line.options.set('strokeColor', color);
            this.state.line.line.options.set('fillColor', color);
        }
        if (
            this.props.typeObject.value === VISUAL_TYPE_OBJECT.POLYGON.value &&
            this.state.polygon &&
            this.state.polygon.polygon
        ) {
            this.state.polygon.polygon.options.set('strokeColor', color);
            this.state.polygon.polygon.options.set('fillColor', color);
        }
    }

    /**
     * Обновляем толщину линии
     */
    updateWeight(weight) {
        if (
            this.props.typeObject.value === VISUAL_TYPE_OBJECT.LINE.value &&
            this.map._editablePolylines &&
            weight
        ) {
            this.state.line.line.options.set('strokeWidth', weight.value);
        }
        if (
            this.props.typeObject.value === VISUAL_TYPE_OBJECT.POLYGON.value &&
            this.state.polygon &&
            this.state.polygon.polygon &&
            weight
        ) {
            this.state.polygon.polygon.options.set('strokeWidth', weight.value);
        }
    }

    /**
     * Рисуем одиночный маркер
     * @param {*} latitude
     * @param {*} longitude
     */
    renderPoint(coords, isFitBouds = false) {
        if (this.state.point) {
            this.editObjectCollectionYandex.remove(this.state.point.marker);
            //this.state.point.marker.removeFrom(this.markerLayer);
        }
        const point = {
            coords: [...coords],
            category: this.props.category,
            marker: this.createMarker(coords),
        };

        if (!this.props.disabled) {
            point.marker.events.add('dragend', (e) => {
                const target = e.get('target');
                let newPoint = { ...this.state.point };
                const currentCoords = target.geometry.getCoordinates();
                newPoint.coords = [
                    {
                        latitude: currentCoords[0],
                        longitude: currentCoords[1],
                    },
                ];
                this.setState({ point: newPoint }, () => this.updateCoords(newPoint.coords));
            });
        }

        this.setState({ point: point }, () => {
            this.editObjectCollectionYandex.add(point.marker);
            if (isFitBouds) {
                this.map.setCenter([point.coords[0].latitude, point.coords[0].longitude]);
            }
            this.updateCoords(point.coords);
        });
    }

    /**
     * Рисуем линию
     * @param {*} latitude
     * @param {*} longitude
     */
    renderLine(coords, isFitBouds) {
        if (this.state.line) {
            this.editObjectCollectionYandex.remove(this.state.line.line);
            //this.state.point.marker.removeFrom(this.markerLayer);
        }
        const line = {
            coords: [...coords],
            category: this.props.category,
            line: this.createLine(coords),
        };

        if (!this.props.disabled) {
            line.line.editor.geometry.events.add('pixelgeometrychange', () => {
                let newLine = { ...this.state.line };
                const currentCoords = newLine.line.geometry.getCoordinates();
                newLine.coords = currentCoords
                    .map((coord) =>
                        coord[0] && coord[1] ? { latitude: coord[0], longitude: coord[1] } : null,
                    )
                    .filter((el) => !!el);
                this.setState({ line: newLine }, () => this.updateCoords(newLine.coords));
            });

            line.line.events.add('contextmenu', this.removeLine.bind(this));
        }

        this.setState({ line: line }, () => {
            this.editObjectCollectionYandex.add(line.line);
            this.updateCoords(line.coords);
            if (isFitBouds) {
                this.map.setBounds(line.line.geometry.getBounds());
                if (!this.props.disabled) {
                    line.line.editor.startEditing();
                }
            } else if (!this.props.disabled) {
                line.line.editor.startDrawing();
            }
        });
    }

    /**
     * Рисуем полигон
     * @param {*} latitude
     * @param {*} longitude
     */
    renderPolygon(coords, isFitBouds) {
        if (this.state.polygon) {
            this.editObjectCollectionYandex.remove(this.state.polygon.polygon);
            //this.state.point.marker.removeFrom(this.markerLayer);
        }
        const polygon = {
            coords: [...coords],
            category: this.props.category,
            polygon: this.createPolygon(coords),
        };

        if (!this.props.disabled) {
            polygon.polygon.editor.geometry.events.add('pixelgeometrychange', () => {
                let newPolygon = { ...this.state.polygon };
                const currentCoords = newPolygon.polygon.geometry.getCoordinates();
                newPolygon.coords = currentCoords[0]
                    .map((coord) =>
                        coord[0] && coord[1] ? { latitude: coord[0], longitude: coord[1] } : null,
                    )
                    .filter((el) => !!el);
                this.setState({ polygon: newPolygon }, () => this.updateCoords(newPolygon.coords));
            });

            polygon.polygon.events.add('contextmenu', this.removePolygon.bind(this));
        }

        this.setState({ polygon: polygon }, () => {
            this.editObjectCollectionYandex.add(polygon.polygon);
            this.updateCoords(polygon.coords);
            if (isFitBouds) {
                this.map.setBounds(polygon.polygon.geometry.getBounds());
                if (!this.props.disabled) {
                    polygon.polygon.editor.startEditing();
                }
            } else if (!this.props.disabled) {
                polygon.polygon.editor.startDrawing();
            }
        });
    }

    render() {
        return (
            <div className={classnames('map-edit__wrap')}>
                {!!this.widthMD() && mapParentActionTemplate(this)}
                <div id='invest-map' className={classnames('map-edit__map')} />
            </div>
        );
    }
}
