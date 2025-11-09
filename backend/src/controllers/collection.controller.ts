import { Request, Response } from "express";
import ExcelJS from "exceljs";
import {
  BIODIVERSITY_CATEGORIES,
  COASTAL_LAND_USE_AND_PLANNING_FIELDS,
  CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS,
  EXCEL_SHEETS,
  GOVERNANCE_INFORMATION,
  MSFD_GES_DESCRIPTORS,
  OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS,
  OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING,
  SOCIAL_ECONOMIC_INFORMATION,
  STRUCTURE,
  WFD_GES_DESCRIPTORS,
} from "../constants";
import { DataProperties, ExcelSheet } from "../types/enums";

export default class CollectionController {
  async processFile(req: Request, res: Response) {
    try {
      const { file } = req;

      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      // Leer el archivo Excel
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(file.buffer as any);

      const data = {
        Relevance: JSON.parse(JSON.stringify(STRUCTURE)),
        Fair: JSON.parse(JSON.stringify(STRUCTURE)),
        "Resolution and temporal": JSON.parse(JSON.stringify(STRUCTURE)),
        SDQF: JSON.parse(JSON.stringify(STRUCTURE)),
      };

      Object.keys(data).forEach(async (key) => {
        EXCEL_SHEETS.forEach(async (excelSheet) => {
          const sheet = workbook.getWorksheet(excelSheet);
          if (sheet) {
            if (key === DataProperties.Relevance) {
              if (excelSheet === ExcelSheet.MSFD_GES) {
                Object.entries(BIODIVERSITY_CATEGORIES).forEach(
                  ([category, row]) => {
                    if (
                      !data[DataProperties.Relevance][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ]
                    ) {
                      data[DataProperties.Relevance][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ] = {
                        "sea birds": {},
                        "marine mammals": {},
                        "marine reptiles": {},
                        fish: {},
                        cephalopods: {},
                        "Pelagic habitats": {},
                        "Benthic habitats": {},
                      };
                    }

                    data[DataProperties.Relevance][ExcelSheet.MSFD_GES][
                      "Descriptor 1: Marine Biodiversity"
                    ][category as keyof typeof BIODIVERSITY_CATEGORIES] = {
                      "Relevance for national MSP process": getNumericValue(
                        sheet.getCell(`B${row}`)
                      ),
                      "Considered/used within MSP process": getNumericValue(
                        sheet.getCell(`C${row}`)
                      ),
                    };
                  }
                );

                MSFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Relevance][
                        ExcelSheet.MSFD_GES
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.MSFD_GES
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Relevance][
                      ExcelSheet.MSFD_GES
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Relevance for national MSP process": getNumericValue(
                      sheet.getCell(`B${row}`)
                    ),
                    "Considered/used within MSP process": getNumericValue(
                      sheet.getCell(`C${row}`)
                    ),
                  };
                });
              } else if (excelSheet === ExcelSheet.WFD_GES) {
                WFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Relevance][
                        ExcelSheet.WFD_GES
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.WFD_GES
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Relevance][
                      ExcelSheet.WFD_GES
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Relevance for national MSP process": getNumericValue(
                      sheet.getCell(`B${row}`)
                    ),
                    "Considered/used within MSP process": getNumericValue(
                      sheet.getCell(`C${row}`)
                    ),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
              ) {
                CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Relevance][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Relevance][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Relevance for national MSP process": getNumericValue(
                        sheet.getCell(`C${row}`)
                      ),
                      "Considered/used within MSP process": getNumericValue(
                        sheet.getCell(`B${row}`)
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE
              ) {
                OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Relevance][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Relevance][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Relevance for national MSP process": getNumericValue(
                        sheet.getCell(`B${row}`)
                      ),
                      "Considered/used within MSP process": getNumericValue(
                        sheet.getCell(`C${row}`)
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS
              ) {
                OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Relevance][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Relevance][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Relevance for national MSP process": getNumericValue(
                        sheet.getCell(`B${row}`)
                      ),
                      "Considered/used within MSP process": getNumericValue(
                        sheet.getCell(`C${row}`)
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
              ) {
                SOCIAL_ECONOMIC_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Relevance][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Relevance][
                      ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Relevance for national MSP process": getNumericValue(
                      sheet.getCell(`B${row}`)
                    ),
                    "Considered/used within MSP process": getNumericValue(
                      sheet.getCell(`C${row}`)
                    ),
                  };
                });
              } else if (excelSheet === ExcelSheet.GOVERNANCE_INFORMATION) {
                GOVERNANCE_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Relevance][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Relevance][
                      ExcelSheet.GOVERNANCE_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Relevance for national MSP process": getNumericValue(
                      sheet.getCell(`B${row}`)
                    ),
                    "Considered/used within MSP process": getNumericValue(
                      sheet.getCell(`C${row}`)
                    ),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
              ) {
                COASTAL_LAND_USE_AND_PLANNING_FIELDS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      data[DataProperties.Relevance][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ]
                    )
                  ) {
                    (
                      data[DataProperties.Relevance][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Relevance][
                      ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Relevance for national MSP process": getNumericValue(
                      sheet.getCell(`B${row}`)
                    ),
                    "Considered/used within MSP process": getNumericValue(
                      sheet.getCell(`C${row}`)
                    ),
                  };
                });
              }
            } else if (key === DataProperties.Fair) {
              if (excelSheet === ExcelSheet.MSFD_GES) {
                Object.entries(BIODIVERSITY_CATEGORIES).forEach(
                  ([category, row]) => {
                    if (
                      !data[DataProperties.Fair][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ]
                    ) {
                      data[DataProperties.Fair][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ] = {
                        "sea birds": {},
                        "marine mammals": {},
                        "marine reptiles": {},
                        fish: {},
                        cephalopods: {},
                        "Pelagic habitats": {},
                        "Benthic habitats": {},
                      };
                    }

                    (
                      data[DataProperties.Fair][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ] as Record<string, any>
                    )[category as keyof typeof BIODIVERSITY_CATEGORIES] = {
                      "Data is Accesible": getNumericValue(
                        sheet.getCell(`E${row}`)
                      ),
                      "Data is Findable": getNumericValue(
                        sheet.getCell(`D${row}`)
                      ),
                      "Data is Interoperable": getNumericValue(
                        sheet.getCell(`F${row}`)
                      ),
                      "Data is Reusable": getNumericValue(
                        sheet.getCell(`G${row}`),
                        true
                      ),
                    };
                  }
                );

                MSFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Fair][ExcelSheet.MSFD_GES] as Record<
                        string,
                        any
                      >)
                    )
                  ) {
                    (
                      data[DataProperties.Fair][ExcelSheet.MSFD_GES] as Record<
                        string,
                        any
                      >
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Fair][ExcelSheet.MSFD_GES] as Record<
                      string,
                      any
                    >
                  )[name][subCategory] = {
                    "Data is Accesible": getNumericValue(
                      sheet.getCell(`E${row}`)
                    ),
                    "Data is Findable": getNumericValue(
                      sheet.getCell(`D${row}`)
                    ),
                    "Data is Interoperable": getNumericValue(
                      sheet.getCell(`F${row}`)
                    ),
                    "Data is Reusable": getNumericValue(
                      sheet.getCell(`G${row}`),
                      true
                    ),
                  };
                });
              } else if (excelSheet === ExcelSheet.WFD_GES) {
                WFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Fair][ExcelSheet.WFD_GES] as Record<
                        string,
                        any
                      >)
                    )
                  ) {
                    (
                      data[DataProperties.Fair][ExcelSheet.WFD_GES] as Record<
                        string,
                        any
                      >
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Fair][ExcelSheet.WFD_GES] as Record<
                      string,
                      any
                    >
                  )[name][subCategory] = {
                    "Data is Accesible": getNumericValue(
                      sheet.getCell(`E${row}`)
                    ),
                    "Data is Findable": getNumericValue(
                      sheet.getCell(`D${row}`)
                    ),
                    "Data is Interoperable": getNumericValue(
                      sheet.getCell(`F${row}`)
                    ),
                    "Data is Reusable": getNumericValue(
                      sheet.getCell(`G${row}`),
                      true
                    ),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
              ) {
                CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Fair][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Fair][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Fair][
                        ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data is Accesible": getNumericValue(
                        sheet.getCell(`E${row}`)
                      ),
                      "Data is Findable": getNumericValue(
                        sheet.getCell(`D${row}`)
                      ),
                      "Data is Interoperable": getNumericValue(
                        sheet.getCell(`F${row}`)
                      ),
                      "Data is Reusable": getNumericValue(
                        sheet.getCell(`G${row}`),
                        true
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE
              ) {
                OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Fair][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Fair][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Fair][
                        ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data is Accesible": getNumericValue(
                        sheet.getCell(`E${row}`)
                      ),
                      "Data is Findable": getNumericValue(
                        sheet.getCell(`D${row}`)
                      ),
                      "Data is Interoperable": getNumericValue(
                        sheet.getCell(`F${row}`)
                      ),
                      "Data is Reusable": getNumericValue(
                        sheet.getCell(`G${row}`),
                        true
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
              ) {
                COASTAL_LAND_USE_AND_PLANNING_FIELDS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Fair][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Fair][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Fair][
                      ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data is Accesible": getNumericValue(
                      sheet.getCell(`E${row}`)
                    ),
                    "Data is Findable": getNumericValue(
                      sheet.getCell(`D${row}`)
                    ),
                    "Data is Interoperable": getNumericValue(
                      sheet.getCell(`F${row}`)
                    ),
                    "Data is Reusable": getNumericValue(
                      sheet.getCell(`G${row}`),
                      true
                    ),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS
              ) {
                OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.Fair][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.Fair][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.Fair][
                        ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data is Accesible": getNumericValue(
                        sheet.getCell(`E${row}`)
                      ),
                      "Data is Findable": getNumericValue(
                        sheet.getCell(`D${row}`)
                      ),
                      "Data is Interoperable": getNumericValue(
                        sheet.getCell(`F${row}`)
                      ),
                      "Data is Reusable": getNumericValue(
                        sheet.getCell(`G${row}`),
                        true
                      ),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
              ) {
                SOCIAL_ECONOMIC_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Fair][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Fair][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Fair][
                      ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data is Accesible": getNumericValue(
                      sheet.getCell(`E${row}`)
                    ),
                    "Data is Findable": getNumericValue(
                      sheet.getCell(`D${row}`)
                    ),
                    "Data is Interoperable": getNumericValue(
                      sheet.getCell(`F${row}`)
                    ),
                    "Data is Reusable": getNumericValue(
                      sheet.getCell(`G${row}`),
                      true
                    ),
                  };
                });
              } else if (excelSheet === ExcelSheet.GOVERNANCE_INFORMATION) {
                GOVERNANCE_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.Fair][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.Fair][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.Fair][
                      ExcelSheet.GOVERNANCE_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data is Accesible": getNumericValue(
                      sheet.getCell(`E${row}`)
                    ),
                    "Data is Findable": getNumericValue(
                      sheet.getCell(`D${row}`)
                    ),
                    "Data is Interoperable": getNumericValue(
                      sheet.getCell(`F${row}`)
                    ),
                    "Data is Reusable": getNumericValue(
                      sheet.getCell(`G${row}`),
                      true
                    ),
                  };
                });
              }
            } else if (key === DataProperties.ResolutionAndTemporal) {
              if (excelSheet === ExcelSheet.MSFD_GES) {
                Object.entries(BIODIVERSITY_CATEGORIES).forEach(
                  ([category, row]) => {
                    if (
                      !data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.MSFD_GES
                      ]["Descriptor 1: Marine Biodiversity"]
                    ) {
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.MSFD_GES
                      ]["Descriptor 1: Marine Biodiversity"] = {
                        "sea birds": {},
                        "marine mammals": {},
                        "marine reptiles": {},
                        fish: {},
                        cephalopods: {},
                        "Pelagic habitats": {},
                        "Benthic habitats": {},
                      };
                    }

                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.MSFD_GES
                      ]["Descriptor 1: Marine Biodiversity"] as Record<string, any>
                    )[category] = {
                      "Temporal coverage": getNumericValue(
                        sheet.getCell(`J${row}`)
                      ),
                      "Spatial resolution of the data (level of details)":
                        getNumericValue(sheet.getCell(`I${row}`)),
                      "Temporal resolution": getNumericValue(
                        sheet.getCell(`K${row}`)
                      ),
                      "Spatial coverage (extension) of the data set":
                        getNumericValue(sheet.getCell(`H${row}`)),
                    };
                  }
                );

                MSFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.MSFD_GES
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.MSFD_GES
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.ResolutionAndTemporal][
                      ExcelSheet.MSFD_GES
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Temporal coverage": getNumericValue(
                      sheet.getCell(`J${row}`)
                    ),
                    "Spatial resolution of the data (level of details)":
                      getNumericValue(sheet.getCell(`I${row}`)),
                    "Temporal resolution": getNumericValue(
                      sheet.getCell(`K${row}`)
                    ),
                    "Spatial coverage (extension) of the data set":
                      getNumericValue(sheet.getCell(`H${row}`)),
                  };
                });
              } else if (excelSheet === ExcelSheet.WFD_GES) {
                WFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.WFD_GES
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.WFD_GES
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.ResolutionAndTemporal][
                      ExcelSheet.WFD_GES
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Temporal coverage": getNumericValue(
                      sheet.getCell(`J${row}`)
                    ),
                    "Spatial resolution of the data (level of details)":
                      getNumericValue(sheet.getCell(`I${row}`)),
                    "Temporal resolution": getNumericValue(
                      sheet.getCell(`K${row}`)
                    ),
                    "Spatial coverage (extension) of the data set":
                      getNumericValue(sheet.getCell(`H${row}`)),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
              ) {
                CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Temporal coverage": getNumericValue(
                        sheet.getCell(`J${row}`)
                      ),
                      "Spatial resolution of the data (level of details)":
                        getNumericValue(sheet.getCell(`I${row}`)),
                      "Temporal resolution": getNumericValue(
                        sheet.getCell(`K${row}`)
                      ),
                      "Spatial coverage (extension) of the data set":
                        getNumericValue(sheet.getCell(`H${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE
              ) {
                OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Temporal coverage": getNumericValue(
                        sheet.getCell(`J${row}`)
                      ),
                      "Spatial resolution of the data (level of details)":
                        getNumericValue(sheet.getCell(`I${row}`)),
                      "Temporal resolution": getNumericValue(
                        sheet.getCell(`K${row}`)
                      ),
                      "Spatial coverage (extension) of the data set":
                        getNumericValue(sheet.getCell(`H${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
              ) {
                COASTAL_LAND_USE_AND_PLANNING_FIELDS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.ResolutionAndTemporal][
                      ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Temporal coverage": getNumericValue(
                      sheet.getCell(`J${row}`)
                    ),
                    "Spatial resolution of the data (level of details)":
                      getNumericValue(sheet.getCell(`I${row}`)),
                    "Temporal resolution": getNumericValue(
                      sheet.getCell(`K${row}`)
                    ),
                    "Spatial coverage (extension) of the data set":
                      getNumericValue(sheet.getCell(`H${row}`)),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS
              ) {
                OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.ResolutionAndTemporal][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Temporal coverage": getNumericValue(
                        sheet.getCell(`J${row}`)
                      ),
                      "Spatial resolution of the data (level of details)":
                        getNumericValue(sheet.getCell(`I${row}`)),
                      "Temporal resolution": getNumericValue(
                        sheet.getCell(`K${row}`)
                      ),
                      "Spatial coverage (extension) of the data set":
                        getNumericValue(sheet.getCell(`H${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
              ) {
                SOCIAL_ECONOMIC_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.ResolutionAndTemporal][
                      ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Temporal coverage": getNumericValue(
                      sheet.getCell(`J${row}`)
                    ),
                    "Spatial resolution of the data (level of details)":
                      getNumericValue(sheet.getCell(`I${row}`)),
                    "Temporal resolution": getNumericValue(
                      sheet.getCell(`K${row}`)
                    ),
                    "Spatial coverage (extension) of the data set":
                      getNumericValue(sheet.getCell(`H${row}`)),
                  };
                });
              } else if (excelSheet === ExcelSheet.GOVERNANCE_INFORMATION) {
                GOVERNANCE_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.ResolutionAndTemporal][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.ResolutionAndTemporal][
                      ExcelSheet.GOVERNANCE_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Temporal coverage": getNumericValue(
                      sheet.getCell(`J${row}`)
                    ),
                    "Spatial resolution of the data (level of details)":
                      getNumericValue(sheet.getCell(`I${row}`)),
                    "Temporal resolution": getNumericValue(
                      sheet.getCell(`K${row}`)
                    ),
                    "Spatial coverage (extension) of the data set":
                      getNumericValue(sheet.getCell(`H${row}`)),
                  };
                });
              }
            } else if (key === DataProperties.SDQF) {
              if (excelSheet === ExcelSheet.MSFD_GES) {
                Object.entries(BIODIVERSITY_CATEGORIES).forEach(
                  ([category, row]) => {
                    if (
                      !data[DataProperties.SDQF][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ]
                    ) {
                      data[DataProperties.SDQF][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ] = {
                        "sea birds": {},
                        "marine mammals": {},
                        "marine reptiles": {},
                        fish: {},
                        cephalopods: {},
                        "Pelagic habitats": {},
                        "Benthic habitats": {},
                      };
                    }

                    (
                      data[DataProperties.SDQF][ExcelSheet.MSFD_GES][
                        "Descriptor 1: Marine Biodiversity"
                      ] as Record<string, any>
                    )[category] = {
                      "Data consistency with MSP input data": getNumericValue(
                        sheet.getCell(`N${row}`)
                      ),
                      "Completeness and timeliness": getNumericValue(
                        sheet.getCell(`L${row}`),
                        true
                      ),
                      "Data accuracy and possible margin of error":
                        getNumericValue(sheet.getCell(`M${row}`)),
                    };
                  }
                );

                // Manejar otros descriptores MSFD
                MSFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.SDQF][ExcelSheet.MSFD_GES] as Record<
                        string,
                        any
                      >)
                    )
                  ) {
                    (
                      data[DataProperties.SDQF][ExcelSheet.MSFD_GES] as Record<
                        string,
                        any
                      >
                    )[name] = {};
                  }

                  (
                    data[DataProperties.SDQF][ExcelSheet.MSFD_GES] as Record<
                      string,
                      any
                    >
                  )[name][subCategory] = {
                    "Data consistency with MSP input data": getNumericValue(
                      sheet.getCell(`N${row}`)
                    ),
                    "Completeness and timeliness": getNumericValue(
                      sheet.getCell(`L${row}`),
                      true
                    ),
                    "Data accuracy and possible margin of error":
                      getNumericValue(sheet.getCell(`M${row}`)),
                  };
                });
              } else if (excelSheet === ExcelSheet.WFD_GES) {
                WFD_GES_DESCRIPTORS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.SDQF][ExcelSheet.WFD_GES] as Record<
                        string,
                        any
                      >)
                    )
                  ) {
                    (
                      data[DataProperties.SDQF][ExcelSheet.WFD_GES] as Record<
                        string,
                        any
                      >
                    )[name] = {};
                  }

                  (
                    data[DataProperties.SDQF][ExcelSheet.WFD_GES] as Record<
                      string,
                      any
                    >
                  )[name][subCategory] = {
                    "Data consistency with MSP input data": getNumericValue(
                      sheet.getCell(`N${row}`)
                    ),
                    "Completeness and timeliness": getNumericValue(
                      sheet.getCell(`L${row}`),
                      true
                    ),
                    "Data accuracy and possible margin of error":
                      getNumericValue(sheet.getCell(`M${row}`)),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
              ) {
                CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.SDQF][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.SDQF][
                          ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data consistency with MSP input data": getNumericValue(
                        sheet.getCell(`N${row}`)
                      ),
                      "Completeness and timeliness": getNumericValue(
                        sheet.getCell(`L${row}`),
                        true
                      ),
                      "Data accuracy and possible margin of error":
                        getNumericValue(sheet.getCell(`M${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE
              ) {
                OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.SDQF][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.SDQF][
                          ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data consistency with MSP input data": getNumericValue(
                        sheet.getCell(`N${row}`)
                      ),
                      "Completeness and timeliness": getNumericValue(
                        sheet.getCell(`L${row}`),
                        true
                      ),
                      "Data accuracy and possible margin of error":
                        getNumericValue(sheet.getCell(`M${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
              ) {
                COASTAL_LAND_USE_AND_PLANNING_FIELDS.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.SDQF][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.SDQF][
                      ExcelSheet.COASTAL_LAND_USE_AND_PLANNING
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data consistency with MSP input data": getNumericValue(
                      sheet.getCell(`N${row}`)
                    ),
                    "Completeness and timeliness": getNumericValue(
                      sheet.getCell(`L${row}`),
                      true
                    ),
                    "Data accuracy and possible margin of error":
                      getNumericValue(sheet.getCell(`M${row}`)),
                  };
                });
              } else if (
                excelSheet === ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS
              ) {
                OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING.forEach(
                  (descriptor) => {
                    const { name, subCategory, row } = descriptor;

                    if (
                      !(
                        name in
                        (data[DataProperties.SDQF][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>)
                      )
                    ) {
                      (
                        data[DataProperties.SDQF][
                          ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                        ] as Record<string, any>
                      )[name] = {};
                    }

                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING
                      ] as Record<string, any>
                    )[name][subCategory] = {
                      "Data consistency with MSP input data": getNumericValue(
                        sheet.getCell(`N${row}`)
                      ),
                      "Completeness and timeliness": getNumericValue(
                        sheet.getCell(`L${row}`),
                        true
                      ),
                      "Data accuracy and possible margin of error":
                        getNumericValue(sheet.getCell(`M${row}`)),
                    };
                  }
                );
              } else if (
                excelSheet === ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
              ) {
                SOCIAL_ECONOMIC_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.SDQF][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.SDQF][
                      ExcelSheet.SOCIAL_ECONOMIC_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data consistency with MSP input data": getNumericValue(
                      sheet.getCell(`N${row}`)
                    ),
                    "Completeness and timeliness": getNumericValue(
                      sheet.getCell(`L${row}`),
                      true
                    ),
                    "Data accuracy and possible margin of error":
                      getNumericValue(sheet.getCell(`M${row}`)),
                  };
                });
              } else if (excelSheet === ExcelSheet.GOVERNANCE_INFORMATION) {
                GOVERNANCE_INFORMATION.forEach((descriptor) => {
                  const { name, subCategory, row } = descriptor;

                  if (
                    !(
                      name in
                      (data[DataProperties.SDQF][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>)
                    )
                  ) {
                    (
                      data[DataProperties.SDQF][
                        ExcelSheet.GOVERNANCE_INFORMATION
                      ] as Record<string, any>
                    )[name] = {};
                  }

                  (
                    data[DataProperties.SDQF][
                      ExcelSheet.GOVERNANCE_INFORMATION
                    ] as Record<string, any>
                  )[name][subCategory] = {
                    "Data consistency with MSP input data": getNumericValue(
                      sheet.getCell(`N${row}`)
                    ),
                    "Completeness and timeliness": getNumericValue(
                      sheet.getCell(`L${row}`),
                      true
                    ),
                    "Data accuracy and possible margin of error":
                      getNumericValue(sheet.getCell(`M${row}`)),
                  };
                });
              }
            }
          }
        });
      });

      res.json({ message: "File processed successfully", data });
    } catch (error) {
      console.error("Error processing file:", error);
      res.status(500).json({ error: "Error processing file" });
    }
  }
}

function getNumericValue(cell: ExcelJS.Cell, result: boolean = false): number {
  const value = result ? (cell.result || cell.value || cell.text || 0) : (cell.value || 0);
  const numValue = Number(value);
  return isNaN(numValue) ? 0 : Math.trunc(numValue);
}
