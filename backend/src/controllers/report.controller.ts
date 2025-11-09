import { Request, Response } from "express";
import {
  BIODIVERSITY_CATEGORIES,
  COASTAL_LAND_USE_AND_PLANNING_FIELDS,
  CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS,
  EXCEL_COLUMNS,
  EXCEL_FIELDS,
  GOVERNANCE_INFORMATION,
  ListClusterActivity,
  ListCodeActivities,
  ListCodeClusters,
  MSFD_GES_DESCRIPTORS,
  OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS,
  OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING,
  OUTPUT_PATH,
  REPORT_TEMPLATE_PATH,
  SOCIAL_ECONOMIC_INFORMATION,
  STRUCTURE,
  WFD_GES_DESCRIPTORS,
} from "../constants";
import ExcelJS from "exceljs";
import path from "path";
import fs from "fs";
import { ExcelSheet } from "../types/enums";
import JSZip from "jszip";
import PptxGenJS from 'pptxgenjs';
const { loadImage } = require('canvas');


export default class ReportController {
  async createReport(req: Request, res: Response) {
    try {
      const { data } = req.body;
    
      if (!data || !Array.isArray(data)) throw new Error("No data provided");

      const zip = new JSZip();

      for (const reportData of data) {
        const organizedData = organizeData(reportData.data);
        const workbook = new ExcelJS.Workbook();
        const templatePath = path.join(__dirname, REPORT_TEMPLATE_PATH);
        await workbook.xlsx.readFile(templatePath);

        Object.keys(organizedData).forEach((key) => {
          let nameSheet = key;
          if (key === ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE) {
              nameSheet = ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE;
          } else if (key === ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING) {
              nameSheet = ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS;
          }
  
          const worksheet = workbook.getWorksheet(nameSheet);
          if (!worksheet) return;
  
          const fillWorksheetData = (descriptor: string,subCategory: string,rowNumber: number) => {
            EXCEL_COLUMNS.forEach((col, index) => {
              let value = undefined;
              let fieldIndex = index;
              
              if (col === "S") fieldIndex = 12;
              else if (col === "T") fieldIndex = 13;
              else if (col === "U") fieldIndex = 14;
              else if (col === "V") fieldIndex = 15;
              else fieldIndex = index;
              
              if(organizedData[key] && 
                 organizedData[key][descriptor] && 
                 organizedData[key][descriptor][subCategory] &&
                 organizedData[key][descriptor][subCategory][EXCEL_FIELDS[fieldIndex]] !== undefined) {
                  value = organizedData[key][descriptor][subCategory][EXCEL_FIELDS[fieldIndex]];
              }
              

              
              let finalValue;
              if (col === "S" || col === "T" || col === "U" || col === "V") {
                if (typeof value === "boolean") {
                  finalValue = value ? "X" : "-";
                } else {
                  finalValue = "-";
                }
              } else {
                if (value === undefined || value === null) {
                  finalValue = '-';
                } else {
                  finalValue = (typeof value === "number") ? Math.trunc(value) : 
                               (typeof value === "boolean") ? (value ? 1 : 0) : 
                               value;
                }
              }
              worksheet.getCell(`${col}${rowNumber}`).value = finalValue;
              
              // Aplicar formato consistente a las columnas "Don't know"
              if (col === "S" || col === "T" || col === "U" || col === "V") {
                const cell = worksheet.getCell(`${col}${rowNumber}`);
                cell.numFmt = '@';  // Formato de texto
                cell.alignment = { horizontal: 'center' };
                cell.font = { bold: false }; 
              }
            });
          };
  
          if (key === ExcelSheet.MSFD_GES) {
            Object.entries(BIODIVERSITY_CATEGORIES).forEach(([category, row]) => {
              fillWorksheetData("Descriptor 1: Marine Biodiversity", category, row);
            });
  
            MSFD_GES_DESCRIPTORS.forEach(({ name, subCategory, row }) => {
              fillWorksheetData(name, subCategory, row);
            });
          } else if (key === ExcelSheet.WFD_GES) {
            WFD_GES_DESCRIPTORS.forEach(({ name, subCategory, row }) => {
              fillWorksheetData(name, subCategory, row);
            });
          } else if (key === ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES) {
            CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS.forEach(
              ({ name, subCategory, row }) => {
                fillWorksheetData(name, subCategory, row);
              }
            );
          } else if (key === ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE) {
            OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS.forEach(
              ({ name, subCategory, row }) => {
                fillWorksheetData(name, subCategory, row);
              }
            );
          } else if (key === ExcelSheet.COASTAL_LAND_USE_AND_PLANNING) {
            COASTAL_LAND_USE_AND_PLANNING_FIELDS.forEach(
              ({ name, subCategory, row }) => {
                fillWorksheetData(name, subCategory, row);
              }
            );
          } else if ( key === ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING ) {
            OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING.forEach(
              ({ name, subCategory, row }) => {
                fillWorksheetData(name, subCategory, row);
              }
            );
          } else if (key === ExcelSheet.SOCIAL_ECONOMIC_INFORMATION) {
            SOCIAL_ECONOMIC_INFORMATION.forEach(({ name, subCategory, row }) => {
              fillWorksheetData(name, subCategory, row);
            });
          } else if (key === ExcelSheet.GOVERNANCE_INFORMATION) {
            GOVERNANCE_INFORMATION.forEach(({ name, subCategory, row }) => {
              fillWorksheetData(name, subCategory, row);
            });
          }
        });

        const buffer = await workbook.xlsx.writeBuffer();
        zip.file(`${reportData.name}_report.xlsx`, buffer);
      }

      const content = await zip.generateAsync({ type: "nodebuffer" });
      const zipPath = path.join(__dirname, OUTPUT_PATH, 'reports.zip');

      fs.writeFileSync(zipPath, content);

      res.download(zipPath, () => {
        fs.unlinkSync(zipPath);
      });
    } catch (error) {
      res.status(500).json({ status: 500, error: (error as Error).message });
    }
  }

  async createReportPPT(req: Request, res: Response) {
    const { images } = req.body;

    if (!images || !Array.isArray(images)) {
      return res.status(400).json({ error: 'Invalid images data' });
    }

    const pptx = new PptxGenJS();

    const promises = images.map(async (img) => {
      const dimensions = await getImageDimensions(img);
      const aspectRatio = dimensions.width / dimensions.height; // Calculamos el aspect ratio
      // TODO: Marina, Me di cuenta de que el frontend realmente está mandando todas las imágenes con el mismo tamaño, pero dejo esto preparado para cuando
      // lleguen bien y así se respete el aspect ratio
    
      // Escalar con un height fijo al 60% y calcular el width proporcional
      const heightPercentage = 60; // Esto es el 60% del slide
      const widthPercentage = heightPercentage * aspectRatio; // Calcular el width proporcional
    
      // Lo convertimos en Coord para que el pptx gen js lo entienda
      const widthScaled = `${widthPercentage}%` as PptxGenJS.Coord;
      const heightScaled = `${heightPercentage}%` as PptxGenJS.Coord;
    
      const slide = pptx.addSlide();
      slide.addImage({
        data: img,
        x: '20%',
        y: '20%',
        w: widthScaled,
        h: heightScaled,
      });
    });
    

    await Promise.all(promises);

    const pptxPath = path.join(__dirname, OUTPUT_PATH, 'charts.pptx');
    await pptx.writeFile({ fileName: pptxPath });

    res.download(pptxPath, () => {
      fs.unlinkSync(pptxPath);
    });
  }
}

async function getImageDimensions(base64: string) {
  // Eliminar el prefijo si existe
  const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');

  // Crear una imagen a partir de los datos base64
  const image = await loadImage(`data:image/png;base64,${base64Data}`);

  // Retornar las dimensiones de la imagen
  return {
    width: image.width,
    height: image.height,
  };
}


function organizeData(data: any) {
  const dataTypes = ["Relevance", "Fair", "Resolution and temporal", "SDQF"];
  function mergeDataSources(path: string[]): any {
    let isCoded = !("Relevance" in data); // Detecta si es codificado

    if (isCoded) {
      // Mapea cada nombre real a su código
      // const [clusterName, activityName, ...rest] = path;
      // const codeCluster = ListCodeClusters.find(obj => Object.values(obj)[0] === clusterName);
      // const clusterCode = codeCluster ? clusterCode)[0] : undefined;
      // const activityCode = NAME_TO_CODE[activityName];

      // // Si hay subcategoría, úsala como índice
      // if (rest.length && typeof NAME_TO_CODE[rest[0]] === "number") {
      //   const idx = NAME_TO_CODE[rest[0]];
      //   return source[clusterCode]?.[activityCode]?.[idx] ?? {};
      // } else {
      //   return source[clusterCode]?.[activityCode] ?? {};
      // }
    const clusterObj = ListCodeClusters.find(obj => Object.values(obj)[0] === path[0]);
    const activityObj = ListCodeActivities.find(obj => Object.values(obj)[0] === path[2]);
    const codeCluster = clusterObj ? Object.keys(clusterObj)[0] : undefined;
    const codeActivity = activityObj ? Object.keys(activityObj)[0] : undefined;

    let valuesArray: any[] | undefined;

    if ( path.length === 3 && codeCluster && codeActivity &&
      STRUCTURE.hasOwnProperty(path[0]) &&
      STRUCTURE[path[0] as keyof typeof STRUCTURE]?.hasOwnProperty(path[1])
    ) {
     const subCategories = ListClusterActivity[path[0]] || [];
      const subcatIdx = subCategories.findIndex(name => name === path[2]);
      if (subcatIdx !== -1 &&  data[codeCluster]?.[codeActivity]) {
        valuesArray = data[codeCluster]?.[codeActivity];
      }
    } else if (path.length === 2 && codeCluster && codeActivity) {
      valuesArray = data[codeCluster]?.[codeActivity];
    }

    // Devuelve objeto { campo: valor } igual que el else
    if (Array.isArray(valuesArray)) {
      const result = Object.fromEntries(EXCEL_FIELDS.map((field, idx) => [field, valuesArray[idx]]));
      
      return result;
    }else {
      return Object.fromEntries(EXCEL_FIELDS.map((field) => [field, 0]));
    }
    } else {
      const result = dataTypes.reduce((merged, type) => {
        let source = data[type];
        for (const key of path) {
          source = source?.[key];
        }
        const mergedResult = { ...merged, ...(source || {}) };
        return mergedResult;
      }, {});
      return result;
    }
    // return dataTypes.reduce((merged, type) => {
    //   let source = data[type];
    //   for (const key of path) {
    //     source = source?.[key];
    //   }
    //   return { ...merged, ...(source || {}) };
    // }, {});
  }

  function buildNestedStructure( structure: any, currentPath: string[] = []): any {
    const result: any = {};

    for (const [key, value] of Object.entries(structure)) {
      if (typeof value === "object" && value !== null) {
        const newPath = [...currentPath, key];
        if (Object.keys(value).length === 0) {
          result[key] = mergeDataSources(newPath);
        } else {
          result[key] = buildNestedStructure(value, newPath);
        }
      }
    }

    return result;
  }

  return buildNestedStructure(STRUCTURE);
}
