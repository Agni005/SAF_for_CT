// Generated from HEFA_SAF_Case_Data_Workbook.xlsx (steady-state model, NOT live plant data; no DWSIM results used).
/* eslint-disable @typescript-eslint/no-explicit-any */
export type CaseData = any;
export const cases: CaseData[] = [
 {
  "id": "Base Case",
  "label": "Base Case",
  "desc": "Existing PFD conditions; H2:oil assumed",
  "changed": "None - Base case",
  "feed": 10000,
  "tri": 0.8,
  "ola": 0.15,
  "wat": 0.05,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 3012.947,
  "yieldPct": 30.129,
  "diesel": 3590.157,
  "naphtha": 1159.018,
  "fuelgas": 93.001,
  "freshH2": 318.7,
  "netH2": 304.907,
  "recH2": 115.107,
  "purge": 12.79,
  "recPurity": 86.971,
  "s42Purity": 96.177,
  "heating": 5719.227,
  "cooling": 5341.809,
  "power": 186.466,
  "specHeat": 1.898,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 889.131,
  "offgas": 1046.78,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 495,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 9505,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 9505,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 459.519,
    "h2": 325.355
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 96.849,
    "P": 40,
    "kgh": 9964.519,
    "h2": 325.355
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 9964.519,
    "h2": 325.355
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 9964.519,
    "h2": 56.95
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 9964.519,
    "h2": 56.95
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 9964.519,
    "h2": 56.95
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 837.011,
    "h2": 56.95
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 889.131,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 8238.378,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 8238.378,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 153.173,
    "h2": 108.452
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 60.238,
    "P": 40,
    "kgh": 8391.551,
    "h2": 108.452
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 8391.551,
    "h2": 108.452
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 8391.551,
    "h2": 106.883
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8391.551,
    "h2": 106.883
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8391.551,
    "h2": 71.95
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8391.551,
    "h2": 71.95
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 8391.551,
    "h2": 71.95
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 536.427,
    "h2": 70.946
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7855.123,
    "h2": 1.004
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7855.123,
    "h2": 1.004
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 93.001,
    "h2": 1.004
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 7762.122,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1159.018,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 6603.104,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 6603.104,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 3012.947,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3590.157,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1373.438,
    "h2": 127.896
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 326.658,
    "h2": 127.896
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 1046.78,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 32.666,
    "h2": 12.79
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 293.992,
    "h2": 115.107
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 318.7,
    "h2": 318.7
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 34.679,
    "P": 20,
    "kgh": 612.692,
    "h2": 433.807
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 612.692,
    "h2": 433.807
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 432.25,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 10.9 m3/h",
    "duty": 14.972,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 126.3",
    "Tout": 96.849,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 96.8 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 96.849,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1745.537,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2515.295,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,373 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 34.679,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 34.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 34.679,
    "Tout": 126.33,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 223.7 kmol/h",
    "duty": 162.861,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 126.33,
    "Tout": 126.33,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 10.6 m3/h",
    "duty": 7.824,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 126.3",
    "Tout": 60.238,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 60.2 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 60.238,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1856.446,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 63.968,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1882.993,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.4% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 93.0 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 266 kW",
    "duty": 1157.018,
    "type": "Heating (reboiler)",
    "sec": 265.608
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 678 kW",
    "duty": 464.007,
    "type": "Heating (reboiler)",
    "sec": 677.913
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 9964.519,
    "h2in": 325.355,
    "h2oil": 11.25,
    "h2used": 268.405,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 8391.551,
    "h2in": 108.452,
    "h2oil": 1.66,
    "h2used": 1.568,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 8391.551,
    "h2in": 106.883,
    "h2oil": 1.676,
    "h2used": 34.933,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1159.018,
    "bott": 6603.104,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 265.608,
    "qr": 1157.018
   },
   "COL-102": {
    "reflux": 2,
    "dist": 3012.947,
    "bott": 3590.157,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 677.913,
    "qr": 464.007
   }
  }
 },
 {
  "id": "Case 1",
  "label": "Case 1",
  "desc": "Feed -10%",
  "changed": "Fresh feed 9,000 kg/h (-10 %)",
  "feed": 9000,
  "tri": 0.8,
  "ola": 0.15,
  "wat": 0.05,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 2711.653,
  "yieldPct": 30.129,
  "diesel": 3231.141,
  "naphtha": 1043.116,
  "fuelgas": 83.701,
  "freshH2": 286.83,
  "netH2": 274.416,
  "recH2": 103.596,
  "purge": 11.511,
  "recPurity": 86.971,
  "s42Purity": 96.177,
  "heating": 5147.304,
  "cooling": 4807.628,
  "power": 167.819,
  "specHeat": 1.898,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 800.218,
  "offgas": 942.102,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 9000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 9000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 9000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 445.5,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 8554.5,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 8554.5,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 413.567,
    "h2": 292.819
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 96.849,
    "P": 40,
    "kgh": 8968.067,
    "h2": 292.819
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 8968.067,
    "h2": 292.819
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 8968.067,
    "h2": 51.255
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8968.067,
    "h2": 51.255
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 8968.067,
    "h2": 51.255
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 753.31,
    "h2": 51.255
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 800.218,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7414.54,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 7414.54,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 137.856,
    "h2": 97.606
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 60.238,
    "P": 40,
    "kgh": 7552.396,
    "h2": 97.606
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 7552.396,
    "h2": 97.606
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 7552.396,
    "h2": 96.195
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7552.396,
    "h2": 96.195
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7552.396,
    "h2": 64.755
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 7552.396,
    "h2": 64.755
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 7552.396,
    "h2": 64.755
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 482.785,
    "h2": 63.852
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7069.611,
    "h2": 0.903
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7069.611,
    "h2": 0.903
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 83.701,
    "h2": 0.903
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 6985.91,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1043.116,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 5942.794,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 5942.794,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 2711.653,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3231.141,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1236.094,
    "h2": 115.107
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 293.992,
    "h2": 115.107
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 942.102,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 29.399,
    "h2": 11.511
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 264.593,
    "h2": 103.596
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 286.83,
    "h2": 286.83
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 34.679,
    "P": 20,
    "kgh": 551.423,
    "h2": 390.426
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 551.423,
    "h2": 390.426
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 9.8 m3/h",
    "duty": 0.729,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 389.025,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 9.8 m3/h",
    "duty": 13.475,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 126.3",
    "Tout": 96.849,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 96.8 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 96.849,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1570.984,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2263.765,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,236 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 34.679,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 34.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 34.679,
    "Tout": 126.33,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 201.4 kmol/h",
    "duty": 146.575,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 126.33,
    "Tout": 126.33,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 9.5 m3/h",
    "duty": 7.041,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 126.3",
    "Tout": 60.238,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 60.2 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 60.238,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1670.801,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 57.571,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1694.693,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.4% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 83.7 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 239 kW",
    "duty": 1041.316,
    "type": "Heating (reboiler)",
    "sec": 239.048
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 610 kW",
    "duty": 417.606,
    "type": "Heating (reboiler)",
    "sec": 610.122
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 8968.067,
    "h2in": 292.819,
    "h2oil": 11.25,
    "h2used": 241.565,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 7552.396,
    "h2in": 97.606,
    "h2oil": 1.66,
    "h2used": 1.412,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 7552.396,
    "h2in": 96.195,
    "h2oil": 1.676,
    "h2used": 31.44,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1043.116,
    "bott": 5942.794,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 239.048,
    "qr": 1041.316
   },
   "COL-102": {
    "reflux": 2,
    "dist": 2711.653,
    "bott": 3231.141,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 610.122,
    "qr": 417.606
   }
  }
 },
 {
  "id": "Case 2",
  "label": "Case 2",
  "desc": "Feed +10%",
  "changed": "Fresh feed 11,000 kg/h (+10 %)",
  "feed": 11000,
  "tri": 0.8,
  "ola": 0.15,
  "wat": 0.05,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 3314.242,
  "yieldPct": 30.129,
  "diesel": 3949.172,
  "naphtha": 1274.92,
  "fuelgas": 102.301,
  "freshH2": 350.57,
  "netH2": 335.398,
  "recH2": 126.617,
  "purge": 14.069,
  "recPurity": 86.971,
  "s42Purity": 96.177,
  "heating": 6291.149,
  "cooling": 5875.99,
  "power": 205.112,
  "specHeat": 1.898,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 978.044,
  "offgas": 1151.458,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 11000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 11000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 11000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 544.5,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 10455.5,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 10455.5,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 505.471,
    "h2": 357.89
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 96.849,
    "P": 40,
    "kgh": 10960.971,
    "h2": 357.89
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 10960.971,
    "h2": 357.89
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 10960.971,
    "h2": 62.645
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 10960.971,
    "h2": 62.645
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 10960.971,
    "h2": 62.645
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 920.712,
    "h2": 62.645
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 978.044,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 9062.215,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 9062.215,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 168.49,
    "h2": 119.297
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 60.238,
    "P": 40,
    "kgh": 9230.706,
    "h2": 119.297
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 9230.706,
    "h2": 119.297
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 9230.706,
    "h2": 117.572
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 9230.706,
    "h2": 117.572
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 9230.706,
    "h2": 79.145
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 9230.706,
    "h2": 79.145
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 9230.706,
    "h2": 79.145
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 590.07,
    "h2": 78.041
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 8640.636,
    "h2": 1.104
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 8640.636,
    "h2": 1.104
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 102.301,
    "h2": 1.104
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 8538.335,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1274.92,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 7263.415,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 7263.415,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 3314.242,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3949.172,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1510.782,
    "h2": 140.686
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 359.324,
    "h2": 140.686
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 1151.458,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 35.932,
    "h2": 14.069
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 323.392,
    "h2": 126.617
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 350.57,
    "h2": 350.57
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 34.679,
    "P": 20,
    "kgh": 673.962,
    "h2": 477.187
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 673.962,
    "h2": 477.187
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 12.0 m3/h",
    "duty": 0.891,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 475.475,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 12.0 m3/h",
    "duty": 16.469,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 126.3",
    "Tout": 96.849,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 96.8 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 96.849,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1920.091,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2766.824,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,511 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 34.679,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 34.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 34.679,
    "Tout": 126.33,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 246.1 kmol/h",
    "duty": 179.147,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 126.33,
    "Tout": 126.33,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 11.6 m3/h",
    "duty": 8.606,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 126.3",
    "Tout": 60.238,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 60.2 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 60.238,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 2042.09,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 70.365,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 2071.292,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.4% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 102.3 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 292 kW",
    "duty": 1272.72,
    "type": "Heating (reboiler)",
    "sec": 292.169
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 746 kW",
    "duty": 510.408,
    "type": "Heating (reboiler)",
    "sec": 745.704
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 10960.971,
    "h2in": 357.89,
    "h2oil": 11.25,
    "h2used": 295.246,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 9230.706,
    "h2in": 119.297,
    "h2oil": 1.66,
    "h2used": 1.725,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 9230.706,
    "h2in": 117.572,
    "h2oil": 1.676,
    "h2used": 38.427,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1274.92,
    "bott": 7263.415,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 292.169,
    "qr": 1272.72
   },
   "COL-102": {
    "reflux": 2,
    "dist": 3314.242,
    "bott": 3949.172,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 745.704,
    "qr": 510.408
   }
  }
 },
 {
  "id": "Case 3",
  "label": "Case 3",
  "desc": "Oleic acid 30 wt%",
  "changed": "Triolein 65 wt%, oleic acid 30 wt% (water 5 wt%)",
  "feed": 10000,
  "tri": 0.65,
  "ola": 0.3,
  "wat": 0.05,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 3034.16,
  "yieldPct": 30.342,
  "diesel": 3615.434,
  "naphtha": 1167.1,
  "fuelgas": 91.785,
  "freshH2": 322.338,
  "netH2": 296.421,
  "recH2": 220.822,
  "purge": 24.536,
  "recPurity": 92.721,
  "s42Purity": 96.907,
  "heating": 5822.288,
  "cooling": 5493.071,
  "power": 228.426,
  "specHeat": 1.919,
  "massClose": 100,
  "carbonClose": 99.957,
  "sour": 895.35,
  "offgas": 979.033,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 495,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 9505,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 9505,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 131.065,
    "P": 40,
    "kgh": 541.967,
    "h2": 407.371
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 99.143,
    "P": 40,
    "kgh": 10046.967,
    "h2": 407.371
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 10046.967,
    "h2": 407.371
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 10046.967,
    "h2": 147.708
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 10046.967,
    "h2": 147.708
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 10046.967,
    "h2": 147.708
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 866.94,
    "h2": 147.708
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 895.35,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 8284.677,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 8284.677,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 131.065,
    "P": 40,
    "kgh": 180.656,
    "h2": 135.79
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 61.736,
    "P": 40,
    "kgh": 8465.333,
    "h2": 135.79
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 8465.333,
    "h2": 135.79
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 8465.333,
    "h2": 134.211
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8465.333,
    "h2": 134.211
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8465.333,
    "h2": 99.032
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8465.333,
    "h2": 99.032
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 8465.333,
    "h2": 99.032
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 556.854,
    "h2": 97.65
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7908.479,
    "h2": 1.381
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7908.479,
    "h2": 1.381
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 91.785,
    "h2": 1.381
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 7816.694,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1167.1,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 6649.593,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 6649.593,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 3034.16,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3615.434,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1423.794,
    "h2": 245.358
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 444.761,
    "h2": 245.358
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 979.033,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 44.476,
    "h2": 24.536
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 400.285,
    "h2": 220.822
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 322.338,
    "h2": 322.338
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 38.327,
    "P": 20,
    "kgh": 722.623,
    "h2": 543.161
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 131.065,
    "P": 40,
    "kgh": 722.623,
    "h2": 543.161
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 432.25,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 10.9 m3/h",
    "duty": 14.972,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 131.1",
    "Tout": 99.143,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 99.1 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 99.143,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1804.199,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2616.868,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,424 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 38.327,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 38.3 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 38.327,
    "Tout": 131.065,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 278.0 kmol/h",
    "duty": 204.777,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 131.065,
    "Tout": 131.065,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 10.6 m3/h",
    "duty": 7.868,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 131.1",
    "Tout": 61.736,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 61.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 61.736,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1888.026,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 65.395,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1926.056,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.6% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 91.8 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 267 kW",
    "duty": 1165.144,
    "type": "Heating (reboiler)",
    "sec": 267.46
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 683 kW",
    "duty": 467.274,
    "type": "Heating (reboiler)",
    "sec": 682.686
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 10046.967,
    "h2in": 407.371,
    "h2oil": 11.25,
    "h2used": 259.663,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 8465.333,
    "h2in": 135.79,
    "h2oil": 2.063,
    "h2used": 1.579,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 8465.333,
    "h2in": 134.211,
    "h2oil": 2.09,
    "h2used": 35.179,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1167.1,
    "bott": 6649.593,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 267.46,
    "qr": 1165.144
   },
   "COL-102": {
    "reflux": 2,
    "dist": 3034.16,
    "bott": 3615.434,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 682.686,
    "qr": 467.274
   }
  }
 },
 {
  "id": "Case 4",
  "label": "Case 4",
  "desc": "Water 10 wt%, triolein:oleic ratio kept",
  "changed": "Water 10 wt% (triolein 75.79 / oleic 14.21 wt%, ratio 80:15 kept)",
  "feed": 10000,
  "tri": 0.758,
  "ola": 0.142,
  "wat": 0.1,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 2854.371,
  "yieldPct": 28.544,
  "diesel": 3401.201,
  "naphtha": 1098.017,
  "fuelgas": 88.106,
  "freshH2": 301.926,
  "netH2": 288.859,
  "recH2": 109.048,
  "purge": 12.116,
  "recPurity": 86.971,
  "s42Purity": 96.177,
  "heating": 5459.403,
  "cooling": 5064.782,
  "power": 176.703,
  "specHeat": 1.913,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 847.598,
  "offgas": 991.686,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 990,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 9010,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 9010,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 435.334,
    "h2": 308.231
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 96.844,
    "P": 40,
    "kgh": 9445.334,
    "h2": 308.231
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 9445.334,
    "h2": 308.231
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 9445.334,
    "h2": 53.952
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 9445.334,
    "h2": 53.952
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 9445.334,
    "h2": 53.952
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 792.958,
    "h2": 53.952
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 847.598,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7804.779,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 7804.779,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 145.111,
    "h2": 102.744
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 60.238,
    "P": 40,
    "kgh": 7949.89,
    "h2": 102.744
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 7949.89,
    "h2": 102.744
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 7949.89,
    "h2": 101.258
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7949.89,
    "h2": 101.258
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7949.89,
    "h2": 68.163
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 7949.89,
    "h2": 68.163
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 7949.89,
    "h2": 68.163
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 508.194,
    "h2": 67.212
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7441.696,
    "h2": 0.951
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7441.696,
    "h2": 0.951
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 88.106,
    "h2": 0.951
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 7353.59,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1098.017,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 6255.572,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 6255.572,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 2854.371,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3401.201,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1301.152,
    "h2": 121.165
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 309.466,
    "h2": 121.165
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 991.686,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 30.947,
    "h2": 12.116
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 278.519,
    "h2": 109.048
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 301.926,
    "h2": 301.926
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 34.679,
    "P": 20,
    "kgh": 580.446,
    "h2": 410.975
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 580.446,
    "h2": 410.975
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 449.222,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 10.4 m3/h",
    "duty": 14.192,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 126.3",
    "Tout": 96.844,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 96.8 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 96.844,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1655.134,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2387.032,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,301 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 34.679,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 34.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 34.679,
    "Tout": 126.33,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 212.0 kmol/h",
    "duty": 154.289,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 126.33,
    "Tout": 126.33,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 10.0 m3/h",
    "duty": 7.412,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 126.3",
    "Tout": 60.238,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 60.2 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 60.238,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1758.738,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 60.601,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1783.888,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.4% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 88.1 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 252 kW",
    "duty": 1096.123,
    "type": "Heating (reboiler)",
    "sec": 251.629
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 642 kW",
    "duty": 439.586,
    "type": "Heating (reboiler)",
    "sec": 642.234
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 9445.334,
    "h2in": 308.231,
    "h2oil": 11.25,
    "h2used": 254.279,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 7949.89,
    "h2in": 102.744,
    "h2oil": 1.66,
    "h2used": 1.486,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 7949.89,
    "h2in": 101.258,
    "h2oil": 1.676,
    "h2used": 33.095,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1098.017,
    "bott": 6255.572,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 251.629,
    "qr": 1096.123
   },
   "COL-102": {
    "reflux": 2,
    "dist": 2854.371,
    "bott": 3401.201,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 642.234,
    "qr": 439.586
   }
  }
 },
 {
  "id": "Case 5",
  "label": "Case 5",
  "desc": "H2:oil 12; stage split 80/20",
  "changed": "Total H2:oil 12 mol/mol; stage split 80:20",
  "feed": 10000,
  "tri": 0.8,
  "ola": 0.15,
  "wat": 0.05,
  "h2oil": 12,
  "stage1": 0.8,
  "saf": 3012.947,
  "yieldPct": 30.129,
  "diesel": 3590.157,
  "naphtha": 1159.016,
  "fuelgas": 92.159,
  "freshH2": 309.534,
  "netH2": 304.907,
  "recH2": 37.512,
  "purge": 4.168,
  "recPurity": 68.249,
  "s42Purity": 95.212,
  "heating": 5651.772,
  "cooling": 5242.045,
  "power": 153.568,
  "specHeat": 1.876,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 889.131,
  "offgas": 1046.847,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 495,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 9505,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 9505,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 121.334,
    "P": 40,
    "kgh": 422.419,
    "h2": 277.636
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 95.273,
    "P": 40,
    "kgh": 9927.419,
    "h2": 277.636
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 9927.419,
    "h2": 277.636
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 9927.419,
    "h2": 9.231
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 9927.419,
    "h2": 9.231
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 9927.419,
    "h2": 9.231
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 799.542,
    "h2": 9.231
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 889.131,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 8238.746,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 8238.746,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 121.334,
    "P": 40,
    "kgh": 105.605,
    "h2": 69.409
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 58.265,
    "P": 40,
    "kgh": 8344.35,
    "h2": 69.409
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 8344.35,
    "h2": 69.409
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 8344.35,
    "h2": 67.841
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8344.35,
    "h2": 67.841
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8344.35,
    "h2": 32.907
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8344.35,
    "h2": 32.907
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 8344.35,
    "h2": 32.907
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 490.071,
    "h2": 32.448
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7854.279,
    "h2": 0.459
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7854.279,
    "h2": 0.459
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 92.159,
    "h2": 0.459
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 7762.121,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1159.016,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 6603.104,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 6603.104,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 3012.947,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3590.157,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1289.613,
    "h2": 41.679
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 242.766,
    "h2": 41.679
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 1046.847,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 24.277,
    "h2": 4.168
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 218.489,
    "h2": 37.512
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 309.534,
    "h2": 309.534
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 30.828,
    "P": 20,
    "kgh": 528.023,
    "h2": 347.045
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 121.334,
    "P": 40,
    "kgh": 528.023,
    "h2": 347.045
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 432.25,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 10.9 m3/h",
    "duty": 14.972,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 121.3",
    "Tout": 95.273,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 95.3 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 95.273,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1714.583,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2465.206,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,290 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 30.828,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 30.8 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 30.828,
    "Tout": 121.334,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 180.8 kmol/h",
    "duty": 129.963,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 121.334,
    "Tout": 121.334,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 80 / 20",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 10.6 m3/h",
    "duty": 7.824,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 121.3",
    "Tout": 58.265,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 58.3 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 58.265,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1821.574,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 62.339,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1833.318,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 5.9% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 92.2 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 266 kW",
    "duty": 1157.018,
    "type": "Heating (reboiler)",
    "sec": 265.608
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 678 kW",
    "duty": 464.007,
    "type": "Heating (reboiler)",
    "sec": 677.913
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 9927.419,
    "h2in": 277.636,
    "h2oil": 9.6,
    "h2used": 268.405,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 8344.35,
    "h2in": 69.409,
    "h2oil": 1.062,
    "h2used": 1.568,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 8344.35,
    "h2in": 67.841,
    "h2oil": 1.064,
    "h2used": 34.933,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1159.016,
    "bott": 6603.104,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 265.608,
    "qr": 1157.018
   },
   "COL-102": {
    "reflux": 2,
    "dist": 3012.947,
    "bott": 3590.157,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 677.913,
    "qr": 464.007
   }
  }
 },
 {
  "id": "Case 6",
  "label": "Case 6",
  "desc": "H2:oil 18",
  "changed": "Total H2:oil 18 mol/mol",
  "feed": 10000,
  "tri": 0.8,
  "ola": 0.15,
  "wat": 0.05,
  "h2oil": 18,
  "stage1": 0.75,
  "saf": 3012.947,
  "yieldPct": 30.129,
  "diesel": 3590.157,
  "naphtha": 1159.018,
  "fuelgas": 93.304,
  "freshH2": 327.648,
  "netH2": 304.907,
  "recH2": 192.92,
  "purge": 21.436,
  "recPurity": 91.795,
  "s42Purity": 96.794,
  "heating": 5784.753,
  "cooling": 5439.849,
  "power": 219.485,
  "specHeat": 1.92,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 889.131,
  "offgas": 1046.78,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 495,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 9505,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 9505,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 129.811,
    "P": 40,
    "kgh": 524.59,
    "h2": 390.426
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 98.591,
    "P": 40,
    "kgh": 10029.59,
    "h2": 390.426
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 10029.59,
    "h2": 390.426
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 10029.59,
    "h2": 122.021
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 10029.59,
    "h2": 122.021
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 10029.59,
    "h2": 122.021
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 902.082,
    "h2": 122.021
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 889.131,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 8238.378,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 8238.378,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 129.811,
    "P": 40,
    "kgh": 174.863,
    "h2": 130.142
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 61.42,
    "P": 40,
    "kgh": 8413.241,
    "h2": 130.142
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 8413.241,
    "h2": 130.142
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 8413.241,
    "h2": 128.574
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8413.241,
    "h2": 128.574
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 8413.241,
    "h2": 93.64
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8413.241,
    "h2": 93.64
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 8413.241,
    "h2": 93.64
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 557.815,
    "h2": 92.334
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7855.426,
    "h2": 1.306
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7855.426,
    "h2": 1.306
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 93.304,
    "h2": 1.306
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 7762.122,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1159.018,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 6603.104,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 6603.104,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 3012.947,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3590.157,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1459.897,
    "h2": 214.355
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 413.117,
    "h2": 214.355
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 1046.78,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 41.312,
    "h2": 21.436
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 371.805,
    "h2": 192.92
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 327.648,
    "h2": 327.648
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 37.361,
    "P": 20,
    "kgh": 699.454,
    "h2": 520.568
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 129.811,
    "P": 40,
    "kgh": 699.454,
    "h2": 520.568
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 432.25,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 10.9 m3/h",
    "duty": 14.972,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 129.8",
    "Tout": 98.591,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 98.6 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 98.591,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1792.73,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2586.873,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,460 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 37.361,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 37.4 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 37.361,
    "Tout": 129.811,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 266.8 kmol/h",
    "duty": 195.88,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 129.811,
    "Tout": 129.811,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 10.6 m3/h",
    "duty": 7.824,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 129.8",
    "Tout": 61.42,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 61.4 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 61.42,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1873.912,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 64.835,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1909.455,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.6% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 93.3 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 266 kW",
    "duty": 1157.018,
    "type": "Heating (reboiler)",
    "sec": 265.608
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 678 kW",
    "duty": 464.007,
    "type": "Heating (reboiler)",
    "sec": 677.913
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 10029.59,
    "h2in": 390.426,
    "h2oil": 13.5,
    "h2used": 268.405,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 8413.241,
    "h2in": 130.142,
    "h2oil": 1.991,
    "h2used": 1.568,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 8413.241,
    "h2in": 128.574,
    "h2oil": 2.016,
    "h2used": 34.933,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1159.018,
    "bott": 6603.104,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 265.608,
    "qr": 1157.018
   },
   "COL-102": {
    "reflux": 2,
    "dist": 3012.947,
    "bott": 3590.157,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 677.913,
    "qr": 464.007
   }
  }
 },
 {
  "id": "Case 7",
  "label": "Case 7",
  "desc": "Water 15 wt% (extra case); triolein:oleic ratio kept",
  "changed": "Water 15 wt% (triolein 71.58 / oleic 13.42 wt%, ratio 80:15 kept)",
  "feed": 10000,
  "tri": 0.716,
  "ola": 0.134,
  "wat": 0.15,
  "h2oil": 15,
  "stage1": 0.75,
  "saf": 2695.795,
  "yieldPct": 26.958,
  "diesel": 3212.246,
  "naphtha": 1037.016,
  "fuelgas": 83.212,
  "freshH2": 285.153,
  "netH2": 272.811,
  "recH2": 102.99,
  "purge": 11.443,
  "recPurity": 86.971,
  "s42Purity": 96.177,
  "heating": 5199.58,
  "cooling": 4787.756,
  "power": 166.94,
  "specHeat": 1.929,
  "massClose": 100,
  "carbonClose": 99.96,
  "sour": 806.064,
  "offgas": 936.593,
  "streams": {
   "S01": {
    "name": "Fresh UCO feed",
    "phase": "Liquid",
    "T": 25,
    "P": 1,
    "kgh": 10000,
    "h2": 0
   },
   "S02": {
    "name": "UCO to feed heater",
    "phase": "Liquid",
    "T": 25,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S03": {
    "name": "Heated UCO to dryer",
    "phase": "Liquid + water",
    "T": 90,
    "P": 3,
    "kgh": 10000,
    "h2": 0
   },
   "S04": {
    "name": "Waste water (dryer)",
    "phase": "Liquid (water)",
    "T": 90,
    "P": 3,
    "kgh": 1485,
    "h2": 0
   },
   "S05": {
    "name": "Dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 3,
    "kgh": 8515,
    "h2": 0
   },
   "S06": {
    "name": "HP dried oil",
    "phase": "Liquid",
    "T": 90,
    "P": 40,
    "kgh": 8515,
    "h2": 0
   },
   "S07": {
    "name": "H2 + recycle gas to stage 1",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 411.149,
    "h2": 291.107
   },
   "S08": {
    "name": "Oil + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 96.837,
    "P": 40,
    "kgh": 8926.149,
    "h2": 291.107
   },
   "S09": {
    "name": "Heated feed to HDO reactor",
    "phase": "Two-phase (liquid + gas)",
    "T": 330,
    "P": 40,
    "kgh": 8926.149,
    "h2": 291.107
   },
   "S10": {
    "name": "HDO reactor effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 330,
    "P": 40,
    "kgh": 8926.149,
    "h2": 50.955
   },
   "S11": {
    "name": "Cooled HDO effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 8926.149,
    "h2": 50.955
   },
   "S12": {
    "name": "Flashed HDO effluent",
    "phase": "Three-phase (gas / organic / aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 8926.149,
    "h2": 50.955
   },
   "S13": {
    "name": "V-101 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 748.905,
    "h2": 50.955
   },
   "S14": {
    "name": "Sour water",
    "phase": "Liquid (aqueous)",
    "T": 55,
    "P": 20,
    "kgh": 806.064,
    "h2": 0
   },
   "S15": {
    "name": "Organic liquid (n-paraffins)",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7371.18,
    "h2": 0
   },
   "S16": {
    "name": "HP organic liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 40,
    "kgh": 7371.18,
    "h2": 0
   },
   "S17": {
    "name": "H2 + recycle gas to stage 2",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 137.05,
    "h2": 97.036
   },
   "S18": {
    "name": "Organic + H2 mixture",
    "phase": "Two-phase (liquid + gas)",
    "T": 60.238,
    "P": 40,
    "kgh": 7508.23,
    "h2": 97.036
   },
   "S19": {
    "name": "Heated feed to isomerization",
    "phase": "Two-phase (liquid + gas)",
    "T": 350,
    "P": 40,
    "kgh": 7508.23,
    "h2": 97.036
   },
   "S20": {
    "name": "Isomerization effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 350,
    "P": 40,
    "kgh": 7508.23,
    "h2": 95.632
   },
   "S21": {
    "name": "Heated feed to hydrocracker",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7508.23,
    "h2": 95.632
   },
   "S22": {
    "name": "Hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 360,
    "P": 40,
    "kgh": 7508.23,
    "h2": 64.376
   },
   "S23": {
    "name": "Cooled hydrocracker effluent",
    "phase": "Two-phase (VLE not calculated)",
    "T": 55,
    "P": 40,
    "kgh": 7508.23,
    "h2": 64.376
   },
   "S24": {
    "name": "Flashed hydrocracker effluent",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 20,
    "kgh": 7508.23,
    "h2": 64.376
   },
   "S25": {
    "name": "V-102 vapour",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 479.961,
    "h2": 63.478
   },
   "S26": {
    "name": "V-102 liquid",
    "phase": "Liquid",
    "T": 55,
    "P": 20,
    "kgh": 7028.268,
    "h2": 0.898
   },
   "S27": {
    "name": "Flashed liquid to degasser",
    "phase": "Two-phase (gas / liquid)",
    "T": 55,
    "P": 1.3,
    "kgh": 7028.268,
    "h2": 0.898
   },
   "S28": {
    "name": "Fuel gas",
    "phase": "Vapour",
    "T": 55,
    "P": 1.3,
    "kgh": 83.212,
    "h2": 0.898
   },
   "S29": {
    "name": "Degassed liquid to naphtha splitter",
    "phase": "Liquid",
    "T": 55,
    "P": 1.3,
    "kgh": 6945.057,
    "h2": 0
   },
   "S30": {
    "name": "Naphtha",
    "phase": "Liquid",
    "T": 105,
    "P": 1.2,
    "kgh": 1037.016,
    "h2": 0
   },
   "S31": {
    "name": "COL-101 bottoms (jet + diesel)",
    "phase": "Liquid",
    "T": 240.622,
    "P": 1.2,
    "kgh": 5908.041,
    "h2": 0
   },
   "S32": {
    "name": "Feed to jet/diesel fractionator",
    "phase": "Two-phase (flash; VLE not calculated)",
    "T": 240.622,
    "P": 0.25,
    "kgh": 5908.041,
    "h2": 0
   },
   "S33": {
    "name": "Jet fuel / SAF",
    "phase": "Liquid",
    "T": 127.213,
    "P": 0.25,
    "kgh": 2695.795,
    "h2": 0
   },
   "S34": {
    "name": "Diesel / heavy",
    "phase": "Liquid",
    "T": 250,
    "P": 0.25,
    "kgh": 3212.246,
    "h2": 0
   },
   "S35": {
    "name": "Combined recycle-gas feed",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 1228.866,
    "h2": 114.433
   },
   "S36": {
    "name": "Cleaned gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 292.273,
    "h2": 114.433
   },
   "S37": {
    "name": "CO2 / H2O / C3+ out",
    "phase": "Vapour (+ condensate)",
    "T": 55,
    "P": 20,
    "kgh": 936.593,
    "h2": 0
   },
   "S38": {
    "name": "Purge gas",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 29.227,
    "h2": 11.443
   },
   "S39": {
    "name": "Recycle gas (REC-1)",
    "phase": "Vapour",
    "T": 55,
    "P": 20,
    "kgh": 263.046,
    "h2": 102.99
   },
   "S40": {
    "name": "Fresh hydrogen",
    "phase": "Vapour",
    "T": 25,
    "P": 20,
    "kgh": 285.153,
    "h2": 285.153
   },
   "S41": {
    "name": "Gas to compressor",
    "phase": "Vapour",
    "T": 34.679,
    "P": 20,
    "kgh": 548.199,
    "h2": 388.143
   },
   "S42": {
    "name": "Compressed H2 + recycle gas",
    "phase": "Vapour",
    "T": 126.33,
    "P": 40,
    "kgh": 548.199,
    "h2": 388.143
   }
  },
  "equipment": {
   "P-101": {
    "name": "Feed pump (UCO)",
    "Tin": 25,
    "Tout": 25,
    "Pin": 1,
    "Pout": 3,
    "param": "dP 2.0 bar; eta 75%; 10.9 m3/h",
    "duty": 0.81,
    "type": "Electrical",
    "sec": "-"
   },
   "H-101": {
    "name": "Feed heater (90 C)",
    "Tin": 25,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Outlet 90 C (PFD)",
    "duty": 466.194,
    "type": "Heating",
    "sec": "-"
   },
   "SEP-101": {
    "name": "Feed dryer / water separator",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 3,
    "param": "Water removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-102": {
    "name": "High-pressure pump (to 40 bar)",
    "Tin": 90,
    "Tout": 90,
    "Pin": 3,
    "Pout": 40,
    "param": "dP 37.0 bar; eta 75%; 9.8 m3/h",
    "duty": 13.412,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-101": {
    "name": "Oil + hydrogen mixer",
    "Tin": "90.0 / 126.3",
    "Tout": 96.837,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 96.8 C (cp-weighted)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-102": {
    "name": "Feed heater (330 C)",
    "Tin": 96.837,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 330 C (PFD)",
    "duty": 1564.73,
    "type": "Heating",
    "sec": "-"
   },
   "R-101": {
    "name": "HDO reactor (330 C, 40 bar)",
    "Tin": 330,
    "Tout": 330,
    "Pin": 40,
    "Pout": 40,
    "param": "X(triglyceride, oleic) 100% (assumed); HDO 75.7% / DCO2 24.3%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-101": {
    "name": "Product cooler (55 C)",
    "Tin": 330,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 330 -> 55 C incl. steam condensation",
    "duty": 2258.77,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-101": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-101": {
    "name": "Three-phase separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Water to aqueous 100.0%",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-103": {
    "name": "Recycle-gas mixer",
    "Tin": "55.0 / 55.0",
    "Tout": 55,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Gas 1,229 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "CS-101": {
    "name": "Gas clean-up (CO2 / H2O / C3+ removal)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "CO2 removal 99%; C3+ removal 99% (assumed)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "SPL-101": {
    "name": "Hydrogen purge / split",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Purge 10% of S36",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "REC-1": {
    "name": "Recycle tear marker (DWSIM convergence block)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Tear stream S39 (no physical equipment)",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "MIX-104": {
    "name": "Fresh hydrogen addition mixer",
    "Tin": "55.0 / 25.0",
    "Tout": 34.679,
    "Pin": "20.00 / 20.00",
    "Pout": 20,
    "param": "Mixed T 34.7 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "K-101": {
    "name": "Hydrogen compressor (20 -> 40 bar)",
    "Tin": 34.679,
    "Tout": 126.33,
    "Pin": 20,
    "Pout": 40,
    "param": "eta 75%; gamma 1.41; 200.2 kmol/h",
    "duty": 145.718,
    "type": "Electrical",
    "sec": "-"
   },
   "SPL-102": {
    "name": "Hydrogen split to stages",
    "Tin": 126.33,
    "Tout": 126.33,
    "Pin": 40,
    "Pout": 40,
    "param": "Stage 1 / stage 2 = 75 / 25",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "P-103": {
    "name": "High-pressure pump (20 -> 40 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 40,
    "param": "dP 20.0 bar; eta 75%; 9.5 m3/h",
    "duty": 7.0,
    "type": "Electrical",
    "sec": "-"
   },
   "MIX-102": {
    "name": "Organic liquid + hydrogen mixer",
    "Tin": "55.0 / 126.3",
    "Tout": 60.238,
    "Pin": "40.00 / 40.00",
    "Pout": 40,
    "param": "Mixed T 60.2 C",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "H-103": {
    "name": "Heater (350 C)",
    "Tin": 60.238,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 350 C (PFD)",
    "duty": 1661.031,
    "type": "Heating",
    "sec": "-"
   },
   "R-102": {
    "name": "Hydroisomerization reactor (350 C)",
    "Tin": 350,
    "Tout": 350,
    "Pin": 40,
    "Pout": 40,
    "param": "n-paraffin conv. 80%; iso-selectivity 97%",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "H-104": {
    "name": "Heater (360 C)",
    "Tin": 350,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Outlet 360 C (PFD)",
    "duty": 57.234,
    "type": "Heating",
    "sec": "-"
   },
   "R-103": {
    "name": "Hydrocracking reactor (360 C)",
    "Tin": 360,
    "Tout": 360,
    "Pin": 40,
    "Pout": 40,
    "param": "Conversion 54.77% of n+iso paraffins",
    "duty": "DATA REQUIRED",
    "type": "Reaction heat",
    "sec": "-"
   },
   "E-102": {
    "name": "Product cooler (55 C)",
    "Tin": 360,
    "Tout": 55,
    "Pin": 40,
    "Pout": 40,
    "param": "Cools 360 -> 55 C (sensible only)",
    "duty": 1684.783,
    "type": "Cooling",
    "sec": "-"
   },
   "VLV-102": {
    "name": "Pressure reduction valve (40 -> 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 40,
    "Pout": 20,
    "param": "dP 20.0 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-102": {
    "name": "Gas-liquid separator (55 C, 20 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 20,
    "param": "Gas fraction 6.4% of inlet mass",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "VLV-103": {
    "name": "Pressure reduction valve (20 -> 1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 20,
    "Pout": 1.3,
    "param": "dP 18.7 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "V-103": {
    "name": "Degasser (1.3 bar)",
    "Tin": 55,
    "Tout": 55,
    "Pin": 1.3,
    "Pout": 1.3,
    "param": "Fuel gas 83.2 kg/h",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-101": {
    "name": "Naphtha splitter (1.2 bar, R = 1.5)",
    "Tin": 55,
    "Tout": 105,
    "Pin": 1.3,
    "Pout": 1.2,
    "param": "R = 1.5; Qc 238 kW",
    "duty": 1035.227,
    "type": "Heating (reboiler)",
    "sec": 237.65
   },
   "VLV-104": {
    "name": "Pressure reduction valve (to 0.25 bar)",
    "Tin": 240.622,
    "Tout": 240.622,
    "Pin": 1.2,
    "Pout": 0.25,
    "param": "dP 0.95 bar",
    "duty": 0,
    "type": "None",
    "sec": "-"
   },
   "COL-102": {
    "name": "Jet / diesel fractionator (0.25 bar, R = 2.0)",
    "Tin": 240.622,
    "Tout": 127.213,
    "Pin": 0.25,
    "Pout": 0.25,
    "param": "R = 2.0; Qc 607 kW",
    "duty": 415.164,
    "type": "Heating (reboiler)",
    "sec": 606.554
   }
  },
  "reactors": {
   "R-101": {
    "T": 330,
    "P": 40,
    "feed": 8926.149,
    "h2in": 291.107,
    "h2oil": 11.25,
    "h2used": 240.152,
    "conv": 1
   },
   "R-102": {
    "T": 350,
    "P": 40,
    "feed": 7508.23,
    "h2in": 97.036,
    "h2oil": 1.66,
    "h2used": 1.403,
    "conv": 0.8
   },
   "R-103": {
    "T": 360,
    "P": 40,
    "feed": 7508.23,
    "h2in": 95.632,
    "h2oil": 1.676,
    "h2used": 31.256,
    "conv": 0.548
   }
  },
  "columns": {
   "COL-101": {
    "reflux": 1.5,
    "dist": 1037.016,
    "bott": 5908.041,
    "purity": 0.976,
    "Ttop": 105,
    "Tbot": 240.622,
    "qc": 237.65,
    "qr": 1035.227
   },
   "COL-102": {
    "reflux": 2,
    "dist": 2695.795,
    "bott": 3212.246,
    "purity": 0.999,
    "Ttop": 127.213,
    "Tbot": 250,
    "qc": 606.554,
    "qr": 415.164
   }
  }
 }
];
