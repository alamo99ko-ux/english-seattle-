import heroSeattleImg from '/src/assets/images/hero_seattle_camp_1795922529758.jpg';
import microsoftCampusImg from '/src/assets/images/corp_microsoft_redmond_1795922529735.jpg';
import boeingHangarImg from '/src/assets/images/corp_boeing_everett_1795922530684.jpg';
import starbucksRoasteryImg from '/src/assets/images/corp_starbucks_seattle_1795922530496.jpg';
import costcoWarehouseImg from '/src/assets/images/corp_costco_warehouse_1795922529927.jpg';
import amazonSpheresImg from '/src/assets/images/corp_amazon_spheres_1795922530299.jpg';

export const MEDIA = {
  heroSeattle: heroSeattleImg,
  heroStudentsLawn: '/images/pdf/obj_24_1191x613.jpg',
  campus: {
    computerLab: '/images/pdf/obj_36_693x390.jpg',
    lounge: '/images/pdf/obj_37_452x293.jpg',
    studyHall: '/images/pdf/obj_38_473x331.jpg',
    cycling: '/images/pdf/obj_39_474x331.jpg',
    snowJump: '/images/pdf/obj_40_333x300.jpg',
  },
  effects: {
    classroom: '/images/pdf/obj_80_631x242.jpg',
    eslTeachers: '/images/pdf/obj_81_620x243.jpg',
    englishBooks: '/images/pdf/obj_82_631x243.jpg',
    memories: '/images/pdf/obj_85_631x243.jpg',
  },
  faculty: {
    johnSmith: '/images/pdf/obj_104_216x250.jpg',
    stephenJohnson: '/images/pdf/obj_105_217x251.jpg',
    nonsoObasi: '/images/pdf/obj_106_210x251.jpg',
    ifeoluwaAdeleke: '/images/pdf/obj_107_210x253.jpg',
  },
  directorKim: '/images/pdf/obj_167_204x260.jpg',
  culture: {
    childrensMuseum: '/images/pdf/obj_171_342x235.jpg',
    pacificScience: '/images/pdf/obj_172_440x196.jpg',
    kidsScienceLabs: '/images/pdf/obj_173_332x205.jpg',
    chihuly: '/images/pdf/obj_174_330x207.jpg',
    mopop: '/images/pdf/obj_175_334x187.jpg',
    seattleArtMuseum: '/images/pdf/obj_176_339x207.jpg',
    woodlandZoo: '/images/pdf/obj_179_331x208.jpg',
    aquarium: '/images/pdf/obj_180_332x208.jpg',
    pikePlace: '/images/pdf/obj_181_331x245.jpg',
    publicLibrary: '/images/pdf/obj_182_455x285.jpg',
    amazonSpheresPdf: '/images/pdf/obj_183_320x224.jpg',
  },
  corporate: {
    microsoft: {
      generatedCampus: microsoftCampusImg,
      stoneSign: '/images/pdf/obj_195_376x239.jpg',
      archway: '/images/pdf/obj_196_355x237.jpg',
      visitorCenter: '/images/pdf/obj_197_352x234.jpg',
      interactiveLab: '/images/pdf/obj_198_354x257.jpg',
      aerialCampus: '/images/pdf/obj_199_361x232.jpg',
      globeLobby: '/images/pdf/obj_200_364x228.jpg',
    },
    boeing: {
      generatedHangar: boeingHangarImg,
      enginesPerc: '/images/pdf/obj_203_372x240.jpg',
      cockpit: '/images/pdf/obj_204_366x247.jpg',
      noseAssembly: '/images/pdf/obj_205_358x240.jpg',
      spaceCapsule: '/images/pdf/obj_206_457x289.jpg',
      fuselageSection: '/images/pdf/obj_207_452x323.jpg',
      factoryFloor: '/images/pdf/obj_208_434x319.jpg',
      flightGallery: '/images/pdf/obj_209_455x421.jpg',
    },
    starbucks: {
      generatedRoastery: starbucksRoasteryImg,
      roasterySilos: '/images/pdf/obj_214_360x250.jpg',
      heritageBuilding: '/images/pdf/obj_215_397x237.jpg',
      pikePlaceOrigin: '/images/pdf/obj_181_331x245.jpg',
    },
    costco: {
      generatedWarehouse: costcoWarehouseImg,
      issaquahPanorama: '/images/pdf/obj_218_569x204.jpg',
    },
    amazon: {
      generatedSpheres: amazonSpheresImg,
      fulfillmentFloor: '/images/pdf/obj_227_338x207.jpg',
      roboticsArm: '/images/pdf/obj_228_514x250.jpg',
      primeAirDrone: '/images/pdf/obj_229_491x290.jpg',
      spheresExterior: '/images/pdf/obj_230_508x266.jpg',
    },
  },
} as const;
