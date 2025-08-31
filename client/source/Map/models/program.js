/**
 * Модель программ
 */
export class Program {
    constructor(params) {
        this.federal = params.federal;
        this.province = params.province;
        this.municipality = params.municipality;
        this.other = params.other;
    }
}
