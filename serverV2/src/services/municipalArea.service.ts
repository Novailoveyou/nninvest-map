import { MunicipalAreaModel } from '@models';
import {
  ILanguageEntity,
  IMunicipalAreaContacts,
  IMunicipalAreaDocument,
} from '@app-types';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const getAllMunicipalAreas = async () => {
  const items = await MunicipalAreaModel.find({})
    .sort({ 'title.RUSSIAN': 1 })
    .lean();

  if (!items.length) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категории не найдены');
  }
  return items;
};

const getMunicipalAreaList = async (filter: string) => {
  const query: Record<string, unknown> = {}; // TODO костыль убрать
  if (filter) {
    query.title = { $regex: filter, $options: 'i' };
  }

  const [items, totalCount] = await Promise.all([
    MunicipalAreaModel.find(query).sort({ 'title.RUSSIAN': 1 }).lean(),
    MunicipalAreaModel.countDocuments(query),
  ]);

  return { items, totalCount };
};

const createMunicipalArea = async (
  title: ILanguageEntity,
  areaContacts: IMunicipalAreaDocument[] | null = null,
) => {
  const newMunicipal: IMunicipalAreaDocument = new MunicipalAreaModel({
    title,
    areaContacts,
  });
  const saved = await newMunicipal.save();
  return saved.toJSON();
};

const updateMunicipalArea = async (
  id: string,
  title: ILanguageEntity,
  areaContacts: IMunicipalAreaContacts[],
) => {
  const area = await MunicipalAreaModel.findById(id);
  if (!area) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }

  area.title = title;
  area.areaContacts = areaContacts;

  const saved = await area.save();
  return saved.toJSON();
};

const getMunicipalAreaById = async (id: string) => {
  const found = await MunicipalAreaModel.findById(id).lean();
  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }
  return found;
};

const removeMunicipalArea = async (id: string) => {
  const exists = await MunicipalAreaModel.findById(id);
  if (!exists) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }

  await MunicipalAreaModel.findByIdAndDelete(id);
};

export {
  getAllMunicipalAreas,
  getMunicipalAreaList,
  createMunicipalArea,
  updateMunicipalArea,
  getMunicipalAreaById,
  removeMunicipalArea,
};
