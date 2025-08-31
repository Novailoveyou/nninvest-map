import { IIndustryDocument, ILanguageEntity } from '@app-types';
import { IndustryModel } from '@models';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

export const getAvailableIndustries = async (): Promise<
  IIndustryDocument[]
> => {
  return IndustryModel.find({}).lean();
};

export const getIndustryList = async (
  filter: string,
): Promise<{ items: IIndustryDocument[]; totalCount: number }> => {
  const query: Record<string, unknown> = {};
  if (filter) {
    query.title = { $regex: filter, $options: 'i' };
  }

  const [items, totalCount] = await Promise.all([
    IndustryModel.find(query).lean(),
    IndustryModel.countDocuments(query),
  ]);

  return { items, totalCount };
};

export const createIndustry = async (
  title: ILanguageEntity,
): Promise<IIndustryDocument> => {
  const industry = new IndustryModel({ title });
  const saved = await industry.save();
  return saved.toJSON();
};

export const updateIndustry = async (
  id: string,
  title: ILanguageEntity,
): Promise<IIndustryDocument> => {
  const industry = await IndustryModel.findById(id);
  if (!industry) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }
  industry.title = title;
  const saved = await industry.save();
  return saved;
};

export const getIndustryById = async (
  id: string,
): Promise<IIndustryDocument> => {
  const found = await IndustryModel.findById(id).lean();
  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }
  return found;
};

export const removeIndustry = async (id: string): Promise<void> => {
  const found = await IndustryModel.findById(id);
  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  }
  await IndustryModel.findByIdAndDelete(id);
};
