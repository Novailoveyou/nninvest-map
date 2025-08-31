import path from 'path';
import fs from 'fs/promises';

const saveToJsonFile = async (fileName: string, data: unknown) => {
  const dir = path.resolve(__dirname, '../data');
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

const currentDate = (): string => {
  const date = new Date();
  const pad = (num: number) => num.toString().padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1); // Месяцы с 0
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}_${month}_${year}_${hours}:${minutes}`;
};

export { saveToJsonFile, currentDate };
