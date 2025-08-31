/**
 * Модель источников финансирования
 */
export class SourceFinancing {
    constructor(params) {
        this.federal = params.federal;
        this.province = params.province;
        this.own = params.own;
        this.other = params.other;
    }
}
