import fs from 'fs/promises';
import path from 'path';
import * as console from 'node:console';
import { GisClient } from './gisClient';

const catalogsIds = [
  7431,
  7444,
  7457,
  7484,
  7485,
  7486,
  7509,
  9091,
  9231,
  9272,
  9273,
  9274,
  9275,
  9276,
  9277,
  9278,
  10804,
  13628,
  13629,
]

const saveToJsonFile = async (fileName: string, data: unknown)=> {
  const dir = path.resolve(__dirname);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

const saveXmlToFile = async (fileName: string, xmlString: string)=> {
  const dir = path.resolve(__dirname);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, fileName);
  await fs.writeFile(filePath, xmlString, 'utf-8');
}

async function main() {
  const client = new GisClient();

  // 1. Получить список всех доступных каталогов
  // console.log(`📁 Start Writing to: catalogs.json`);
  // const catalogs = await client.getCatalogList();
  // console.log(catalogs);
  // await saveToJsonFile('./catalogs.json', catalogs);
  // await saveXmlToFile('./catalogs.xml', catalogs);

  // 2. Получить спецификацию одного из каталогов (например, тестового 9277)
  // for (let id of catalogsIds) {
  //   console.log(`📁 Start getting spec to id : ${id}`);
  //   const spec = await client.getCatalogSpec(id);
  //   await saveXmlToFile(`./catalogsSpec/${id}.xml`, spec)
  //   console.log(`📁 end getting spec to id : ${id}`);
  // await saveToJsonFile('catalog_spec.json', spec);
  // }

  //   // 3. Получить элементы из тестового каталога
  for (let id of catalogsIds) {
    console.log(`📁 Start getting items to catalog id : ${id}`);
    const catalogItems = await client.getCatalogItems(id);
    // await saveToJsonFile('catalog_items.json', items);
    await saveXmlToFile(`./catalogsitems/${id}.xml`, catalogItems)
    console.log(`📁 end getting items to catalog id : ${id}`);
  }

  process.exit(0);


  // 4. Отправить новый элемент
//   const customXml = `
// <message>
//   <catalog>
//     <item action="added" isManualGeo="true">
//       <categories>
//         <category tech_name="тест_Нижегородская область - Полезные ископаемые">9277</category>
//       </categories>
//       <data>
//         <attribute field_id="-2" tech_name="system_object_id" type="STRING"><values><value>test_${Date.now()}</value></values></attribute>
//         <attribute field_id="141785" tech_name="deposit_name_MAPS" type="STRING"><values><value>Проверка объекта</value></values></attribute>
//         <attribute field_id="141789" tech_name="coordinate_flag_MAPS" type="BOOLEAN"><values><value>1</value></values></attribute>
//       </data>
//     </item>
//   </catalog>
// </message>`.trim();

  // const setDataResponse = await client.setDataIn(customXml);
  // await saveToJsonFile('set_data_in_response.json', setDataResponse);
}

main().catch((err) => {
  console.error('❌ Ошибка при выполнении main:', err);
});
