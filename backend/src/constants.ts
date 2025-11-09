import { MSFDDescriptor } from "./types/interfaces";

export const REPORT_TEMPLATE_PATH = '../../templates/template.xlsx';
export const OUTPUT_PATH = '../../templates/outputs/';

export const STRUCTURE = {
  "MSFD GES": {
    "Descriptor 1: Marine Biodiversity": {
      "sea birds": {},
      "marine mammals": {},
      "marine reptiles": {},
      fish: {},
      cephalopods: {},
      "Pelagic habitats": {},
      "Benthic habitats": {},
    },
    "Descriptor 2: Non-indigenous species": {
      "Non-indigenous species": {},
    },
    "Descriptor 3: Commercial species": {
      "Commercial species": {},
    },
    "Descriptor 4: Marine food webs": {
      "Marine food webs": {},
    },
    "Descriptor 5: Human-induced eutrophication": {
      "Human-induced eutrophication": {},
    },
    "Descriptor 6: Sea-floor integrity": {
      "Sea floor integrity": {},
    },
    "Descriptor 7: Hydrographical conditions": {
      "Hydrographical conditions": {},
    },
    "Descriptor 8: Contaminants": {
      "Contaminants": {},
    },
    "Descriptor 9: Contaminants in seafoods": {
      "Contaminants in seafoods": {},
    },
    "Descriptor 10: Marine litter": {
      "Marine litter": {},
    },
    "Descriptor 11: Energy, including underwater noise": {
      "Energy and noise": {},
    },
  },
  "WFD GES": {
    "Biological Quality Elements": {
      Phytoplankton: {},
      Phytobenthos: {},
      "Benthic invertebrates": {},
      Fish: {},
      Macrophytes: {},
    },
    "Physico-chemical elements": {
      Nutrients: {},
      "Organic pollution": {},
      Acidification: {},
      "Specific pollution": {},
    },
    "Hydromorphology elements": {
      Hydrology: {},
      Morphology: {},
    },
  },
  "Conservation & designated sites": {
    "Marine Protected Areas": {
      "Marine Protected Areas": {},
    },
    "Coastal Protected Areas": {
      "Coastal Protected Areas": {},
    },
    "Designated sites on conservation different form above": {
      "Designated sites on conservation different form above": {},
    },
    "Designated sites on security": {
      "Designated sites on security": {},
    },
    "Designated sites on safety": {
      "Designated sites on safety": {},
    },
    "Designated sites on risk controls": {
      "Designated sites on risk controls": {},
    },
  },
  "Oceanographic characteristics and climate": {
    Physics: {
      Waves: {},
      "Water Temperature": {},
      "Water Salinity": {},
      Currents: {},
      "Optical properties": {},
      "Sea level": {},
      "Atmospheric pressure": {},
      Winds: {},
      "Water conductivity": {},
      Bathymetry: {},
    },
  },
  "Coastal Land use & Planning": {
    "1_PrimaryProduction": {
      "1_1_Agriculture": {},
      "1_1_1_CommercialAgriculturalProduction": {},
      "1_1_2_FarmingInfrastructure": {},
      "1_1_3_AgriculturalProductionForOwnConsumption": {},
      "1_2_Forestry": {},
      "1_2_1_ForestryBasedOnShortRotation": {},
      "1_2_2_ForestryBasedOnIntermediateOrLongRotation": {},
      "1_2_3_ForestryBasedOnContinuousCover": {},
      "1_3_MiningAndQuarrying": {},
      "1_3_1_MiningOfEnergyProducingMaterials": {},
      "1_3_2_MiningOfMetalOres": {},
      "1_3_3_OtherMiningAndQuarrying": {},
      "1_4_AquacultureAndFishing": {},
      "1_4_1_Aquaculture": {},
      "1_4_2_ProfessionalFishing": {},
      "1_5_OtherPrimaryProduction": {},
      "1_5_1_Hunting": {},
      "1_5_2_ManagementOfMigratoryAnimals": {},
      "1_5_3_PickingOfNaturalProducts": {},
    },
    "2_SecondaryProduction": {
      "2_1_RawIndustry": {},
      "2_1_1_ManufacturingOfTextileProducts": {},
      "2_1_2_ManufacturingOfWoodAndWoodBasedProducts": {},
      "2_1_3_ManufacturingOfPulpPaperAndPaperProducts": {},
      "2_1_4_ManufacturingOfCokeRefinedPetroleumProductsAndNuclearFuel": {},
      "2_1_5_ManufacturingOfChemicalsChemicalProductsManMadeFibers": {},
      "2_1_6_ManufacturingOfBasicMetalsAndFabricatedMetals": {},
      "2_1_7_ManufacturingOfNonMetallicMineralProducts": {},
      "2_1_8_ManufacturingOfRubberPlasticProducts": {},
      "2_1_9_ManufacturingOfOtherRawMaterials": {},
      "2_2_HeavyEndProductIndustry": {},
      "2_2_1_ManufacturingOfMachinery": {},
      "2_2_2_ManufacturingOfVehiclesAndTransportEquipment": {},
      "2_2_2_1_Shipyards": {},
      "2_2_3_ManufacturingOfOtherHeavyEndProducts": {},
      "2_3_LightEndProductIndustry": {},
      "2_3_1_ManufacturingOfFoodBeveragesAndTobaccoProducts": {},
      "2_3_2_ManufacturingOfClothesAndLeather": {},
      "2_3_3_PublishingAndPrinting": {},
      "2_3_4_ManufacturingOfElectricalAndOpticalEquipment": {},
      "2_3_5_ManufacturingOfOtherLightEndProducts": {},
      "2_4_EnergyProduction": {},
      "2_4_1_NuclearBasedEnergyProduction": {},
      "2_4_2_FossilFuelBasedEnergyProduction": {},
      "2_4_3_BiomassBasedEnergyProduction": {},
      "2_4_4_RenewableEnergyProduction": {},
      "2_5_OtherIndustry": {},
    },
    "3_TertiaryProduction": {
      "3_1_CommercialServices": {},
      "3_1_1_WholesaleAndRetailTradeAndRepairOfVehiclesAndPersonalAndHouseholdGoods":
        {},
      "3_1_2_RealEstateServices": {},
      "3_1_3_AccommodationAndFoodServices": {},
      "3_1_4_OtherCommercialServices": {},
      "3_2_FinancialProfessionalAndInformationServices": {},
      "3_2_1_FinancialAndInsuranceServices": {},
      "3_2_2_ProfessionalTechnicalAndScientificServices": {},
      "3_2_3_InformationAndCommunicationServices": {},
      "3_2_4_AdministrativeAndSupportServices": {},
      "3_2_5_OtherFinancialProfessionalAndInformationServices": {},
      "3_3_CommunityServices": {},
      "3_3_1_PublicAdministrationDefenceAndSocialSecurityServices": {},
      "3_3_2_EducationalServices": {},
      "3_3_3_HealthAndSocialServices": {},
      "3_3_4_ReligiousServices": {},
      "3_3_5_OtherCommunityServices": {},
      "3_4_CulturalEntertainmentAndRecreationalServices": {},
      "3_4_1_CulturalServices": {},
      "3_4_2_EntertainmentServices": {},
      "3_4_3_SportsInfrastructure": {},
      "3_4_4_OpenAirRecreationalAreas": {},
      "3_4_5_OtherRecreationalServices": {},
      "3_5_OtherServices": {},
    },
    "4_TransportNetworksLogisticsAndUtilities": {
      "4_1_TransportNetworks": {},
      "4_1_1_RoadTransport": {},
      "4_1_2_RailwayTransport": {},
      "4_1_3_AirTransport": {},
      "4_1_4_WaterTransport": {},
      "4_2_LogisticalAndStorageServices": {},
      "4_3_Utilities": {},
      "4_3_1_ElectricityGasAndThermalPowerDistributionServices": {},
      "4_3_2_WaterAndSewageInfrastructure": {},
      "4_3_3_WasteTreatment": {},
      "4_3_4_OtherUtilities": {},
    },
    "5_ResidentialUse": {
      "5_ResidentialUse": {},
      "5_1_PermanentResidentialUse": {},
      "5_2_ResidentialUseWithOtherCompatibleUses": {},
      "5_3_OtherResidentialUse": {},
    },
    "6_OtherUses": {
      "6_1_TransitionalAreas": {},
      "6_2_AbandonedAreas": {},
      "6_3_NaturalAreasNotInOtherEconomicUse": {},
      "6_3_1_LandAreasNotInOtherEconomicUse": {},
      "6_3_2_WaterAreasNotInOtherEconomicUse": {},
      "6_4_AreasWhereAnyUseAllowed": {},
      "6_5_AreasWithoutAnySpecifiedPlannedUse": {},
      "6_6_NotKnownUse": {},
    },
  },
  "Operative maritime activities and Planning": {
    "Primary Production": {
      "1_4_1_Aquaculture": {},
      "1_4_1_1_FinfishAquaculture": {},
      "1_4_1_2_Molluscs Aquaculture": {},
      "1_4_1_3_SeaweedAquaculture": {},
      "1_4_2_ProfessionalFishing": {},
      "1_4_4_RecreationalFishing": {},
      "1_3_1_MiningOfEnergyProducingMaterials": {},
      "1_3_2_MiningOfMetalOres": {},
      "1_3_3_OtherMiningAndQuarrying": {},
      "1_3_4_CarbonCapture": {},
      "other primary production": {},
    },
    "Secondary Production": {
      "heavy end product industry": {},
      "light end product industry": {},
      "raw industry": {},
      "energy production": {},
      "2_4_4_RenewableEnergyProduction": {},
      "2_4_4_1_RenewableEnergyProductionWind": {},
      "2_4_4_2_RenewableEnergyProductionCurrent": {},
      "2_4_4_3_RenewableEnergyProductionThermal": {},
      "2_4_4_4_RenewableEnergyProductionWave": {},
      "2_4_4_5_RenewableEnergyProductionTidal": {},
      "2_4_4_6_RenewableEnergyProductionOsmotic": {},
      "other industry": {},
      "2_5_1_BlueBioTech": {},
      "2_5_2_Desalation": {},
    },
    "Tertiary Production": {
      "commercial services": {},
      "community services": {},
      "cultural entertainment and recreational services": {},
      "3_4_1_CulturalServices": {},
      "3_4_2_EntertainmentServices": {},
      "3_4_3_SportsInfrastructure": {},
      "3_4_4_OpenAirRecreationalAreas": {},
      "3_4_5_OtherRecreationalServices": {},
      "3_4_6_MaritimeServices": {},
      "3_4_6_1_NauticalSports": {},
      "3_4_6_1_1_Surf": {},
      "3_4_6_1_2_Windsurf": {},
      "3_4_6_1_3_Kitesurf": {},
      "3_4_6_2_Beaches": {},
      "3_4_6_3_CoastalTourism": {},
      "3_4_6_3_1_WhaleWatching": {},
      "3_4_6_3_2_ScubaDiving": {},
      "3_4_7_UnderwaterCulturalHeritage": {},
      "3_4_7_1_Natural": {},
      "3_4_7_2_Wreck": {},
      "3_4_7_3_Archeological": {},
      "3_4_8_Others": {},
      "financial professional and information services": {},
      "other services": {},
    },
    "Transport networks logistics and utilities": {
      "4_1_4_WaterTransport": {},
      "4_1_4_1_Harbours": {},
      "4_1_4_1_1_Port": {},
      "4_1_4_1_2_FishPort": {},
      "4_1_4_1_3_CommercialPort": {},
      "4_1_4_1_4_CruisesFerriesPort": {},
      "4_1_4_1_5_RecreationalPort": {},
      "4_1_4_2_AnchorageArea": {},
      "4_1_4_3_MaritimeTrafficLanes": {},
      "4_1_4_4_MarineTrafficSafetyZone": {},
      "4_1_5_OtherTransportNetwork": {},
      "4_2_LogisticalAndStorageServices": {},
      "4_2_1_OffShoreSuply": {},
      "4_3_Utilities": {},
      "4_3_1_ElectricityGasAndThermalPowerDistributionServices": {},
      "4_3_1_1_OilLine": {},
      "4_3_1_2_GasLine": {},
      "4_3_2_WaterAndSewageInfrastructure": {},
      "4_3_2_1_SubmarineOutfall": {},
      "4_3_3_WasteTreatment": {},
      "4_3_3_1_SolidWasteTreatment": {},
      "4_3_3_2_WaterWasteTreatment": {},
      "4_3_3_3_MarineLitterLocation": {},
      "4_3_3_4_MarineOilDischarge": {},
      "4_3_3_5_MarineWasteDumping": {},
      "4_3_4_OtherUtilities": {},
      "4_3_5_SubmarineCables": {},
      "4_3_5_1_SubmarineCablePower": {},
      "4_3_5_2_SubmarineCableTelecom": {},
      "4_3_8_LandReclamation": {},
      "4_3_9_CarbonStorage": {},
      "4_3_10_TechnicalInfraestructure": {},
      "logistical and storage services": {},
    },
    "5_ResidentialUse": {
        "5_ResidentialUse": {},
    },
    "Other uses": {
      "6_4_AreasWhereAnyUseAllowed": {},
      "6_5_AreasWithoutAnySpecifiedPlannedUse": {},
      "6_6_NotKnownUse": {},
      "6_7_ProtectedArea": {},
      "6_7_1_MarineProtectedArea": {},
      "6_7_2_NoTakeZone": {},
      "6_7_3_SpeciesCorridor": {},
      "6_7_3_1_BirdsMigrationCorridor": {},
      "6_7_4_EcologicalProtection": {},
      "6_7_5_CoastalProtection": {},
      "6_7_6_NavigationProtection": {},
      "6_7_7_HeritageProtection": {},
      "6_8_MilitarArea": {},
    },
  },
  "Socio-economic information": {
    "Socio-economic information": {
      "population characteristics": {},
      "coastal sectors jobs": {},
      "coastal sectors income": {},
      "maritime sectors jobs": {},
      "Maritime sectors income": {},
    },
  },
  "Governance information": {
    "Administrative competence": {
      "Area of planning": {},
      "Maritime activities": {},
      "Coastal Activities": {},
    },
    "International regulations": {
      conventions: {},
      Legislation: {},
      Policies: {},
    },
  },
};

export const EXCEL_FIELDS = [
  "Relevance for national MSP process",
  "Considered/used within MSP process",
  "Data is Findable",
  "Data is Accesible",
  "Data is Interoperable",
  "Spatial coverage (extension) of the data set",
  "Spatial resolution of the data (level of details)",
  "Temporal coverage",
  "Temporal resolution",
  "Completeness and timeliness",
  "Data accuracy and possible margin of error",
  "Data consistency with MSP input data",
  "Relevance for MSP - Don't know/Check later",
  "FAIR - Don't know/Check later",
  "Spatial and temporal coverage & resolution - Don't know/Check later",
  "SDQF - Don't know/Check later"
] as const;

export const ListNameClusters=Object.keys(STRUCTURE);
export const ListAllActivity = Object.values(STRUCTURE).flatMap(descriptorObj =>
    Object.values(descriptorObj).flatMap(activityObj => 
        Object.keys(activityObj)
    )
);
export const ListClusterActivity =Object.fromEntries(
  Object.entries(STRUCTURE).map(([cluster, descriptorObj]) => [
    cluster,
    Object.values(descriptorObj)
      .flatMap(activityObj => Object.keys(activityObj))
  ])
);
export const ListAutomaticQuestions=[EXCEL_FIELDS[5],EXCEL_FIELDS[10]]
export const nameAllTopics=['Relevance for MSP','FAIR', 'Spatial and temporal coverage & resolution', 'SDQF']
export const ListCodeSteps= nameAllTopics.map((question, i) => ({
  [`Topic-${i + 1}`]: question
}));
export const ListCodeClusters= ListNameClusters.map((cluster, i) => ({
  [`Cluster-${i + 1}`]: cluster
}));
export const ListCodeActivities= ListAllActivity.map((activity, i) => ({
  [`Activity-${i + 1}`]: activity
}));
export const ListCodeQuestions= EXCEL_FIELDS.map((question, i) => ({
    [`Question-${i + 1}`]: question
}));



export const BIODIVERSITY_CATEGORIES = {
  "sea birds": 4,
  "marine mammals": 5,
  "marine reptiles": 6,
  fish: 7,
  cephalopods: 8,
  "Pelagic habitats": 9,
  "Benthic habitats": 10,
};

export const EXCEL_COLUMNS = [
  "B",
  "C",
  "D",
  "E",
  "F",
  "H",
  "I",
  "J",
  "K",
  "M",
  "N",
  "S",
  "T",
  "U",
  "V"
] as const;

export type ExcelField = (typeof EXCEL_FIELDS)[number];

export type ExcelColumn = (typeof EXCEL_COLUMNS)[number];

export const MSFD_GES_DESCRIPTORS: MSFDDescriptor[] = [
  {
    name: "Descriptor 2: Non-indigenous species",
    subCategory: "Non-indigenous species",
    row: 11,
  },
  {
    name: "Descriptor 3: Commercial species",
    subCategory: "Commercial species",
    row: 12,
  },
  {
    name: "Descriptor 4: Marine food webs",
    subCategory: "Marine food webs",
    row: 13,
  },
  {
    name: "Descriptor 5: Human-induced eutrophication",
    subCategory: "Human-induced eutrophication",
    row: 14,
  },
  {
    name: "Descriptor 6: Sea-floor integrity",
    subCategory: "Sea floor integrity",
    row: 15,
  },
  {
    name: "Descriptor 7: Hydrographical conditions",
    subCategory: "Hydrographical conditions",
    row: 16,
  },
  {
    name: "Descriptor 8: Contaminants",
    subCategory: "Contaminants",
    row: 17,
  },
  {
    name: "Descriptor 9: Contaminants in seafoods",
    subCategory: "Contaminants in seafoods",
    row: 18,
  },
  {
    name: "Descriptor 10: Marine litter",
    subCategory: "Marine litter",
    row: 19,
  },
  {
    name: "Descriptor 11: Energy, including underwater noise",
    subCategory: "Energy and noise",
    row: 20,
  },
] as const;

export const WFD_GES_DESCRIPTORS: MSFDDescriptor[] = [
    {
        name: "Biological Quality Elements",
        subCategory: "Phytoplankton",
        row: 2,
    },
    {
        name: "Biological Quality Elements",
        subCategory: "Phytobenthos",
        row: 3,
    },
    {
        name: "Biological Quality Elements",
        subCategory: "Benthic invertebrates",
        row: 4,
    },
    {
        name: "Biological Quality Elements",
        subCategory: "Fish",
        row: 5,
    },
    {
        name: "Biological Quality Elements",
        subCategory: "Macrophytes",
        row: 6,
    },
    {
        name: "Physico-chemical elements",
        subCategory: "Nutrients",
        row: 7,
    },
    {
        name: "Physico-chemical elements",
        subCategory: "Organic pollution",
        row: 8,
    },
    {
        name: "Physico-chemical elements",
        subCategory: "Acidification",
        row: 9,
    },
    {
        name: "Physico-chemical elements",
        subCategory: "Specific pollution",
        row: 10,
    },
    {
        name: "Hydromorphology elements",
        subCategory: "Hydrology",
        row: 11,
    },
    {
        name: "Hydromorphology elements",
        subCategory: "Morphology",
        row: 12,
    },
];

export const CONSERVATION_AND_DESIGNATED_SITES_DESCRIPTORS: MSFDDescriptor[] = [
    {
        name: "Marine Protected Areas",
        subCategory: "Marine Protected Areas",
        row: 2,
    },
    {
        name: "Coastal Protected Areas",
        subCategory: "Coastal Protected Areas",
        row: 3,
    },
    {
        name: "Designated sites on conservation different form above",
        subCategory: "Designated sites on conservation different form above",
        row: 4,
    },
    {
        name: "Designated sites on security",
        subCategory: "Designated sites on security",
        row: 5,
    },
    {
        name: "Designated sites on safety",
        subCategory: "Designated sites on safety",
        row: 6,
    },
    {
        name: "Designated sites on risk controls",
        subCategory: "Designated sites on risk controls",
        row: 7,
    },
];

export const OCEANOGRAPHIC_CHARACTERISTICS_AND_CLIMATE_DESCRIPTORS: MSFDDescriptor[] = [
    {
        name: "Physics",
        subCategory: "Waves",
        row: 2,
    },
    {
        name: "Physics",
        subCategory: "Water Temperature",
        row: 3,
    },
    {
        name: "Physics",
        subCategory: "Water Salinity",
        row: 4,
    },
    {
        name: "Physics",
        subCategory: "Currents",
        row: 5,
    },
    {
        name: "Physics",
        subCategory: "Optical properties",
        row: 6,
    },
    {
        name: "Physics",
        subCategory: "Sea level",
        row: 7,
    },
    {
        name: "Physics",
        subCategory: "Atmospheric pressure",
        row: 8,
    },
    {
        name: "Physics",
        subCategory: "Winds",
        row: 9,
    },
    {
        name: "Physics",
        subCategory: "Water conductivity",
        row: 10,
    },
    {
        name: "Physics",
        subCategory: "Bathymetry",
        row: 11,
    },
];

export const COASTAL_LAND_USE_AND_PLANNING_FIELDS: MSFDDescriptor[] = [
    {
        name: "1_PrimaryProduction",
        subCategory: "1_PrimaryProduction",
        row: 2,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_1_Agriculture",
        row: 3,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_1_1_CommercialAgriculturalProduction",
        row: 4,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_1_2_FarmingInfrastructure",
        row: 5,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_1_3_AgriculturalProductionForOwnConsumption",
        row: 6,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_2_Forestry",
        row: 7,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_2_1_ForestryBasedOnShortRotation",
        row: 8,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_2_2_ForestryBasedOnIntermediateOrLongRotation",
        row: 9,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_2_3_ForestryBasedOnContinuousCover",
        row: 10,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_3_MiningAndQuarrying",
        row: 11,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_3_1_MiningOfEnergyProducingMaterials",
        row: 12,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_3_2_MiningOfMetalOres",
        row: 13,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_3_3_OtherMiningAndQuarrying",
        row: 14,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_4_AquacultureAndFishing",
        row: 15,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_4_1_Aquaculture",
        row: 16,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_4_2_ProfessionalFishing",
        row: 17,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_5_OtherPrimaryProduction",
        row: 18,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_5_1_Hunting",
        row: 19,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_5_2_ManagementOfMigratoryAnimals",
        row: 20,
    },
    {
        name: "1_PrimaryProduction",
        subCategory: "1_5_3_PickingOfNaturalProducts",
        row: 21,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_SecondaryProduction",
        row: 22,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_RawIndustry",
        row: 23,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_1_ManufacturingOfTextileProducts",
        row: 24,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_2_ManufacturingOfWoodAndWoodBasedProducts",
        row: 25,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_3_ManufacturingOfPulpPaperAndPaperProducts",
        row: 26,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_4_ManufacturingOfCokeRefinedPetroleumProductsAndNuclearFuel",
        row: 27,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_5_ManufacturingOfChemicalsChemicalProductsManMadeFibers",
        row: 28,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_6_ManufacturingOfBasicMetalsAndFabricatedMetals",
        row: 29,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_7_ManufacturingOfNonMetallicMineralProducts",
        row: 30,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_8_ManufacturingOfRubberPlasticProducts",
        row: 31,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_1_9_ManufacturingOfOtherRawMaterials",
        row: 32,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_2_HeavyEndProductIndustry",
        row: 33,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_2_1_ManufacturingOfMachinery",
        row: 34,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_2_2_ManufacturingOfVehiclesAndTransportEquipment",
        row: 35,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_2_2_1_Shipyards",
        row: 36,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_2_3_ManufacturingOfOtherHeavyEndProducts",
        row: 37,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_LightEndProductIndustry",
        row: 38,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_1_ManufacturingOfFoodBeveragesAndTobaccoProducts",
        row: 39,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_2_ManufacturingOfClothesAndLeather",
        row: 40,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_3_PublishingAndPrinting",
        row: 41,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_4_ManufacturingOfElectricalAndOpticalEquipment",
        row: 42,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_3_5_ManufacturingOfOtherLightEndProducts",
        row: 43,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_4_EnergyProduction",
        row: 44,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_4_1_NuclearBasedEnergyProduction",
        row: 45,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_4_2_FossilFuelBasedEnergyProduction",
        row: 46,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_4_3_BiomassBasedEnergyProduction",
        row: 47,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_4_4_RenewableEnergyProduction",
        row: 48,
    },
    {
        name: "2_SecondaryProduction",
        subCategory: "2_5_OtherIndustry",
        row: 49,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_TertiaryProduction",
        row: 50,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_1_CommercialServices",
        row: 51,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_1_1_WholesaleAndRetailTradeAndRepairOfVehiclesAndPersonalAndHouseholdGoods",
        row: 52,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_1_2_RealEstateServices",
        row: 53,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_1_3_AccommodationAndFoodServices",
        row: 54,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_1_4_OtherCommercialServices",
        row: 55,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_FinancialProfessionalAndInformationServices",
        row: 56,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_1_FinancialAndInsuranceServices",
        row: 57,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_2_ProfessionalTechnicalAndScientificServices",
        row: 58,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_3_InformationAndCommunicationServices",
        row: 59,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_4_AdministrativeAndSupportServices",
        row: 60,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_2_5_OtherFinancialProfessionalAndInformationServices",
        row: 61,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_CommunityServices",
        row: 62,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_1_PublicAdministrationDefenceAndSocialSecurityServices",
        row: 63,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_2_EducationalServices",
        row: 64,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_3_HealthAndSocialServices",
        row: 65,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_4_ReligiousServices",
        row: 66,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_3_5_OtherCommunityServices",
        row: 67,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_CulturalEntertainmentAndRecreationalServices",
        row: 68,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_1_CulturalServices",
        row: 69,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_2_EntertainmentServices",
        row: 70,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_3_SportsInfrastructure",
        row: 71,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_4_OpenAirRecreationalAreas",
        row: 72,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_4_5_OtherRecreationalServices",
        row: 73,
    },
    {
        name: "3_TertiaryProduction",
        subCategory: "3_5_OtherServices",
        row: 74,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_TransportNetworksLogisticsAndUtilities",
        row: 75,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_1_TransportNetworks",
        row: 76,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_1_1_RoadTransport",
        row: 77,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_1_2_RailwayTransport",
        row: 78,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_1_3_AirTransport",
        row: 79,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_1_4_WaterTransport",
        row: 80,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_2_LogisticalAndStorageServices",
        row: 81,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_3_Utilities",
        row: 82,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_3_1_ElectricityGasAndThermalPowerDistributionServices",
        row: 83,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_3_2_WaterAndSewageInfrastructure",
        row: 84,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_3_3_WasteTreatment",
        row: 85,
    },
    {
        name: "4_TransportNetworksLogisticsAndUtilities",
        subCategory: "4_3_4_OtherUtilities",
        row: 86,
    },
    {
        name: "5_ResidentialUse",
        subCategory: "5_ResidentialUse",
        row: 87,
    },
    {
        name: "5_ResidentialUse",
        subCategory: "5_1_PermanentResidentialUse",
        row: 88,
    },
    {
        name: "5_ResidentialUse",
        subCategory: "5_2_ResidentialUseWithOtherCompatibleUses",
        row: 89,
    },
    {
        name: "5_ResidentialUse",
        subCategory: "5_3_OtherResidentialUse",
        row: 90,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_OtherUses",
        row: 91,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_1_TransitionalAreas",
        row: 92,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_2_AbandonedAreas",
        row: 93,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_3_NaturalAreasNotInOtherEconomicUse",
        row: 94,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_3_1_LandAreasNotInOtherEconomicUse",
        row: 95,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_3_2_WaterAreasNotInOtherEconomicUse",
        row: 96,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_4_AreasWhereAnyUseAllowed",
        row: 97,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_5_AreasWithoutAnySpecifiedPlannedUse",
        row: 98,
    },
    {
        name: "6_OtherUses",
        subCategory: "6_6_NotKnownUse",
        row: 99,
    },
];

export const OPERATIVE_MARITIME_ACTIVITIES_AND_PLANNING: MSFDDescriptor[] = [
    {
        name: "Primary Production",
        subCategory: "Primary production",
        row: 2,
    },
    {
        name: "Primary Production",
        subCategory: "aquaculture and fishing",
        row: 3,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_1_Aquaculture",
        row: 4,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_1_1_FinfishAquaculture",
        row: 5,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_1_2_Molluscs Aquaculture",
        row: 6,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_1_3_SeaweedAquaculture",
        row: 7,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_2_ProfessionalFishing",
        row: 8,
    },
    {
        name: "Primary Production",
        subCategory: "1_4_4_RecreationalFishing",
        row: 9,
    },
    {
        name: "Primary Production",
        subCategory: "mining and quarrying",
        row: 10,
    },
    {
        name: "Primary Production",
        subCategory: "1_3_1_MiningOfEnergyProducingMaterials",
        row: 11,
    },
    {
        name: "Primary Production",
        subCategory: "1_3_2_MiningOfMetalOres",
        row: 12,
    },
    {
        name: "Primary Production",
        subCategory: "1_3_3_OtherMiningAndQuarrying",
        row: 13,
    },
    {
        name: "Primary Production",
        subCategory: "1_3_4_CarbonCapture",
        row: 14,
    },
    {
        name: "Primary Production",
        subCategory: "other primary production",
        row: 15,
    },
    {
        name: "Secondary Production",
        subCategory: "Secondary production",
        row: 16,
    },
    {
        name: "Secondary Production",
        subCategory: "heavy end product industry",
        row: 17,
    },
    {
        name: "Secondary Production",
        subCategory: "light end product industry",
        row: 18,
    },
    {
        name: "Secondary Production",
        subCategory: "raw industry",
        row: 19,
    },
    {
        name: "Secondary Production",
        subCategory: "energy production",
        row: 20,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_RenewableEnergyProduction",
        row: 21,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_1_RenewableEnergyProductionWind",
        row: 22,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_2_RenewableEnergyProductionCurrent",
        row: 23,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_3_RenewableEnergyProductionThermal",
        row: 24,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_4_RenewableEnergyProductionWave",
        row: 25,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_5_RenewableEnergyProductionTidal",
        row: 26,
    },
    {
        name: "Secondary Production",
        subCategory: "2_4_4_6_RenewableEnergyProductionOsmotic",
        row: 27,
    },
    {
        name: "Secondary Production",
        subCategory: "other industry",
        row: 28,
    },
    {
        name: "Secondary Production",
        subCategory: "2_5_1_BlueBioTech",
        row: 29,
    },
    {
        name: "Secondary Production",
        subCategory: "2_5_2_Desalation",
        row: 30,
    },
    {
        name: "Tertiary Production",
        subCategory: "Tertiary production",
        row: 31,
    },
    {
        name: "Tertiary Production",
        subCategory: "commercial services",
        row: 32,
    },
    {
        name: "Tertiary Production",
        subCategory: "community services",
        row: 33,
    },
    {
        name: "Tertiary Production",
        subCategory: "cultural entertainment and recreational services",
        row: 34,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_1_CulturalServices",
        row: 35,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_2_EntertainmentServices",
        row: 36,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_3_SportsInfrastructure",
        row: 37,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_4_OpenAirRecreationalAreas",
        row: 38,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_5_OtherRecreationalServices",
        row: 39,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_MaritimeServices",
        row: 40,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_1_NauticalSports",
        row: 41,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_1_1_Surf",
        row: 42,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_1_2_Windsurf",
        row: 43,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_1_3_Kitesurf",
        row: 44,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_2_Beaches",
        row: 45,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_3_CoastalTourism",
        row: 46,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_3_1_WhaleWatching",
        row: 47,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_6_3_2_ScubaDiving",
        row: 48,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_7_UnderwaterCulturalHeritage",
        row: 49,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_7_1_Natural",
        row: 50,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_7_2_Wreck",
        row: 51,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_7_3_Archeological",
        row: 52,
    },
    {
        name: "Tertiary Production",
        subCategory: "3_4_8_Others",
        row: 53,
    },
    {
        name: "Tertiary Production",
        subCategory: "financial professional and information services",
        row: 54,
    },
    {
        name: "Tertiary Production",
        subCategory: "other services",
        row: 55,
    },
     {
        name: "5_ResidentialUse",
        subCategory: "5_ResidentialUse",
        row: 56,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_TransportNetworksLogisticsAndUtilities",
        row: 58,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_WaterTransport",
        row: 59,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_Harbours",
        row: 60,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_1_Port",
        row: 61,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_2_FishPort",
        row: 62,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_3_CommercialPort",
        row: 63,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_4_CruisesFerriesPort",
        row: 64,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_1_5_RecreationalPort",
        row: 65,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_2_AnchorageArea",
        row: 66,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_3_MaritimeTrafficLanes",
        row: 67,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_4_4_MarineTrafficSafetyZone",
        row: 68,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_1_5_OtherTransportNetwork",
        row: 69,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_2_LogisticalAndStorageServices",
        row: 70,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_2_1_OffShoreSuply",
        row: 71,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_Utilities",
        row: 72,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_1_ElectricityGasAndThermalPowerDistributionServices",
        row: 73,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_1_1_OilLine",
        row: 74,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_1_2_GasLine",
        row: 75,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_2_WaterAndSewageInfrastructure",
        row: 76,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_2_1_SubmarineOutfall",
        row: 77,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_WasteTreatment",
        row: 78,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_1_SolidWasteTreatment",
        row: 79,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_2_WaterWasteTreatment",
        row: 80,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_3_MarineLitterLocation",
        row: 81,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_4_MarineOilDischarge",
        row: 82,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_3_5_MarineWasteDumping",
        row: 83,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_4_OtherUtilities",
        row: 84,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_5_SubmarineCables",
        row: 85,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_5_1_SubmarineCablePower",
        row: 86,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_5_2_SubmarineCableTelecom",
        row: 87,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_8_LandReclamation",
        row: 88,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_9_CarbonStorage",
        row: 89,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "4_3_10_TechnicalInfraestructure",
        row: 90,
    },
    {
        name: "Transport networks logistics and utilities",
        subCategory: "logistical and storage services",
        row: 91,
    },
    {
        name: "Other uses",
        subCategory: "6_OtherUses",
        row: 93,
    },
    {
        name: "Other uses",
        subCategory: "6_4_AreasWhereAnyUseAllowed",
        row: 94,
    },
    {
        name: "Other uses",
        subCategory: "6_5_AreasWithoutAnySpecifiedPlannedUse",
        row: 95,
    },
    {
        name: "Other uses",
        subCategory: "6_6_NotKnownUse",
        row: 96,
    },
    {
        name: "Other uses",
        subCategory: "6_7_ProtectedArea",
        row: 97,
    },
    {
        name: "Other uses",
        subCategory: "6_7_1_MarineProtectedArea",
        row: 98,
    },
    {
        name: "Other uses",
        subCategory: "6_7_2_NoTakeZone",
        row: 99,
    },
    {
        name: "Other uses",
        subCategory: "6_7_3_SpeciesCorridor",
        row: 100,
    },
    {
        name: "Other uses",
        subCategory: "6_7_3_1_BirdsMigrationCorridor",
        row: 101,
    },
    {
        name: "Other uses",
        subCategory: "6_7_4_EcologicalProtection",
        row: 102,
    },
    {
        name: "Other uses",
        subCategory: "6_7_5_CoastalProtection",
        row: 103,
    },
    {
        name: "Other uses",
        subCategory: "6_7_6_NavigationProtection",
        row: 104,
    },
    {
        name: "Other uses",
        subCategory: "6_7_7_HeritageProtection",
        row: 105,
    },
    {
        name: "Other uses",
        subCategory: "6_8_MilitarArea",
        row: 106,
    },
];

export const SOCIAL_ECONOMIC_INFORMATION: MSFDDescriptor[] = [
    {
        name: "Socio-economic information",
        subCategory: "population characteristics",
        row: 2,
    },
    {
        name: "Socio-economic information",
        subCategory: "coastal sectors jobs",
        row: 3,
    },
    {
        name: "Socio-economic information",
        subCategory: "coastal sectors income",
        row: 4,
    },
    {
        name: "Socio-economic information",
        subCategory: "maritime sectors jobs",
        row: 5,
    },
    {
        name: "Socio-economic information",
        subCategory: "Maritime sectors income",
        row: 6,
    },
];

export const GOVERNANCE_INFORMATION: MSFDDescriptor[] = [
    {
        name: "Administrative competence",
        subCategory: "Area of planning",
        row: 3,
    },
    {
        name: "Administrative competence",
        subCategory: "Maritime activities",
        row: 4,
    },
    {
        name: "Administrative competence",
        subCategory: "Coastal Activities",
        row: 5,
    },
    {
        name: "International regulations",
        subCategory: "conventions",
        row: 7,
    },
    {
        name: "International regulations",
        subCategory: "Legislation",
        row: 8,
    },
    {
        name: "International regulations",
        subCategory: "Policies",
        row: 9,
    },
];

import { ExcelSheet } from './types/enums';

export const EXCEL_SHEETS = [
    ExcelSheet.MSFD_GES,
    ExcelSheet.WFD_GES,
    ExcelSheet.CONSERVATION_AND_DESIGNATED_SITES,
    ExcelSheet.OCEANOGRAPHIC_CS_AND_CLIMATE,
    ExcelSheet.COASTAL_LAND_USE_AND_PLANNING,
    ExcelSheet.O_MARITIME_ACTIVITIES_AND_MPS,
    ExcelSheet.SOCIAL_ECONOMIC_INFORMATION,
    ExcelSheet.GOVERNANCE_INFORMATION,
];
