interface TypeCategoryInterface {
    [index: string]: string;
    TRANSPORT_LOGIC: string;
    ENGINEERING_INFRA: string;
    COMMUNAL_INFRA: string;
    ENGINEERING_SECURITY: string;
    TELE_INFRA: string;
    SOCIAL_INFRA: string;
    TOURISM_INFRA: string;
    TOSER_KHAB: string;
    TOSER_KMS: string;
    TOSER_NIK: string;
    PORT_VLAD: string;
    ENGINEERING: string;
    GAS_SUPPLY: string;
    EDUCATION: string;
    MEDICINE: string;
    CULTURE: string;
    SPORT: string;
    SOCIAL_SECURITY: string;
    MINERALS: string;
    REFINING_COMPLEX: string;
    INDUSTRY_COMPLEX: string;
    ENGINEERING_METALLURGY: string;
    FISHING_COMPLEX: string;
    AGROINDUSTRIAL_COMPLEX: string;
    CONSUMER_MARKET: string;
    BUILDING_MATERIALS: string;
    INFRASTRUCTURE_OBJECTS_TOSER_KHAB: string;
    INVESTMENT_OBJECTS: string;
    INVESTMENT_OBJECTS_TOSER_KHAB: string;
    INFRASTRUCTURE_OBJECTS_TOSER_KMS: string;
    INVESTMENT_OBJECTS_TOSER_KMS: string;
    INFRASTRUCTURE_OBJECTS_TOSER_NIK: string;
    INVESTMENT_OBJECTS_TOSER_NIK: string;
    INNOVATION_INFRA: string;
}

class TypeCategoryClass {
    static enum: TypeCategoryInterface = {
        TRANSPORT_LOGIC: 'TRANSPORT_LOGIC', // Объекты транспортно-логистической инфраструктуры
        ENGINEERING_INFRA: 'ENGINEERING_INFRA', // Объекты инженерной инфраструктуры
        COMMUNAL_INFRA: 'COMMUNAL_INFRA', // Объекты коммунальной инфраструктуры
        ENGINEERING_SECURITY: 'ENGINEERING_SECURITY', // Объекты инженерной защиты территории
        TELE_INFRA: 'TELE_INFRA', // Объекты телекоммуникационной инфраструктуры, в том числе почтовой
        SOCIAL_INFRA: 'SOCIAL_INFRA', // Объекты социальной инфраструктуры
        TOURISM_INFRA: 'TOURISM_INFRA', // Объекты гостиничной и туристической инфраструктуры
        TOSER_KHAB: 'TOSER_KHAB', // ТОСЭР 'Хабаровск'
        TOSER_KMS: 'TOSER_KMS', // ТОСЭР 'Комсомольск'
        TOSER_NIK: 'TOSER_NIK', // ТОСЭР 'Николаевск'
        PORT_VLAD: 'PORT_VLAD', // Свободный порт 'Владивосток'
        ENGINEERING: 'ENGINEERING', // Энергетика
        GAS_SUPPLY: 'GAS_SUPPLY', // Газоснабжение
        EDUCATION: 'EDUCATION', // Образование
        MEDICINE: 'MEDICINE', // Зравоохранение
        CULTURE: 'CULTURE', // Культура
        SPORT: 'SPORT', // Физическая культура и спорт
        SOCIAL_SECURITY: 'SOCIAL_SECURITY', // Социальная защита
        MINERALS: 'MINERALS', // Добыча и переработка полезных ископаемых
        REFINING_COMPLEX: 'REFINING_COMPLEX', // Нефтеперерабатывающий комплекс
        INDUSTRY_COMPLEX: 'INDUSTRY_COMPLEX', // Лесопромышленный комплекс
        ENGINEERING_METALLURGY: 'ENGINEERING_METALLURGY', // Машиностроение и металлургия
        FISHING_COMPLEX: 'FISHING_COMPLEX', // Рыбопромышленный комплекс
        AGROINDUSTRIAL_COMPLEX: 'AGROINDUSTRIAL_COMPLEX', // Агропромышленный комплекс
        CONSUMER_MARKET: 'CONSUMER_MARKET', // Потребительский рынок, пищевая и перерабатывающая промышленность
        BUILDING_MATERIALS: 'BUILDING_MATERIALS', // роизводство строительных материалов
        INFRASTRUCTURE_OBJECTS_TOSER_KHAB: 'INFRASTRUCTURE_OBJECTS_TOSER_KHAB', // Объекты инфраструктуры ТОСЭР 'Хабаровск
        INVESTMENT_OBJECTS: 'INVESTMENT_OBJECTS', // Инвестиционные объекты
        INVESTMENT_OBJECTS_TOSER_KHAB: 'INVESTMENT_OBJECTS_TOSER_KHAB', // Инвестиционные объекты ТОСЭР 'Хабаровск
        INFRASTRUCTURE_OBJECTS_TOSER_KMS: 'INFRASTRUCTURE_OBJECTS_TOSER_KMS', // Объекты инфраструктуры ТОСЭР 'Комсомольск'
        INVESTMENT_OBJECTS_TOSER_KMS: 'INVESTMENT_OBJECTS_TOSER_KMS', // Инвестиционные объекты ТОСЭР 'Комсомольск'
        INFRASTRUCTURE_OBJECTS_TOSER_NIK: 'INFRASTRUCTURE_OBJECTS_TOSER_NIK', // Объекты инфраструктуры ТОСЭР 'Николаевск'
        INVESTMENT_OBJECTS_TOSER_NIK: 'INVESTMENT_OBJECTS_TOSER_NIK', // Инвестиционные объекты ТОСЭР 'Николаевск'
        INNOVATION_INFRA: 'INNOVATION_INFRA', // Объекты инновационной инфраструктуры
    };
}

export default TypeCategoryClass;
