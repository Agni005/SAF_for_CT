// Generated from HEFA_SAF_Steady_State_Sensitivity_Dataset.xlsx
// SAF rate = 3013 x (yield / 80); H2 use = 220 x (yield / 80) for TP cases,
// 220 for CMP-07/08, and a stoichiometric estimate for CMP-09/10 (same formulas as the workbook).
// NOTE: synthetic screening estimates, not measured plant data and not DWSIM output.

export type Scenario = {
  id: string; study: string; changed: string;
  tempC: number; pressureBar: number; h2Purity: number;
  triolein: number; oleic: number; water: number; h2Ratio: string;
  yieldPct: number; safKgH: number; h2KgH: number;
  interpretation: string; status: string;
};
export type Basis = { parameter: string; value: string; unit: string; note: string };
export type Trend = { change: string; trend: string; verify: string };
export type Source = { topic: string; note: string };

export const scenarios: Scenario[] = [
  {
    "id": "TP-01",
    "study": "Temperature-pressure sensitivity",
    "changed": "HDO pressure",
    "tempC": 330,
    "pressureBar": 30,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 78.5,
    "safKgH": 2956.5,
    "h2KgH": 215.9,
    "interpretation": "Lower pressure than base; reduced H2 partial pressure may limit HDO.",
    "status": "Synthetic estimate; not DWSIM output"
  },
  {
    "id": "TP-02",
    "study": "Temperature-pressure sensitivity",
    "changed": "Base case",
    "tempC": 330,
    "pressureBar": 40,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 80,
    "safKgH": 3013.0,
    "h2KgH": 220.0,
    "interpretation": "Presentation base case: 330°C and 40 bar; 80 wt% hydrocarbon-yield anchor.",
    "status": "Deck-anchored; dependent values estimated"
  },
  {
    "id": "TP-03",
    "study": "Temperature-pressure sensitivity",
    "changed": "HDO pressure",
    "tempC": 330,
    "pressureBar": 70,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 82.5,
    "safKgH": 3107.2,
    "h2KgH": 226.9,
    "interpretation": "Higher pressure supports hydrogenation/HDO; higher compression duty is expected.",
    "status": "Synthetic estimate; not DWSIM output"
  },
  {
    "id": "TP-04",
    "study": "Temperature-pressure sensitivity",
    "changed": "HDO temperature",
    "tempC": 360,
    "pressureBar": 30,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 82.5,
    "safKgH": 3107.2,
    "h2KgH": 226.9,
    "interpretation": "Higher temperature increases conversion tendency; low pressure can constrain HDO.",
    "status": "Synthetic estimate; not DWSIM output"
  },
  {
    "id": "TP-05",
    "study": "Temperature-pressure sensitivity",
    "changed": "HDO temperature",
    "tempC": 360,
    "pressureBar": 40,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 84,
    "safKgH": 3163.7,
    "h2KgH": 231.0,
    "interpretation": "Higher severity may raise hydrocarbon yield but increases hot-spot/coking risk.",
    "status": "Synthetic estimate; not DWSIM output"
  },
  {
    "id": "TP-06",
    "study": "Temperature-pressure sensitivity",
    "changed": "HDO temperature + pressure",
    "tempC": 360,
    "pressureBar": 70,
    "h2Purity": 99,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 85.5,
    "safKgH": 3220.1,
    "h2KgH": 235.1,
    "interpretation": "Highest modelled yield candidate; validate catalyst stability, compression and selectivity.",
    "status": "Synthetic combined-case estimate; validate in DWSIM"
  },
  {
    "id": "CMP-07",
    "study": "Composition sensitivity",
    "changed": "Fresh H2 purity",
    "tempC": 330,
    "pressureBar": 40,
    "h2Purity": 95,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 total H2-containing gas basis",
    "yieldPct": 79.5,
    "safKgH": 2994.2,
    "h2KgH": 220.0,
    "interpretation": "At the same total gas-to-oil ratio, lower H2 purity reduces effective H2 availability.",
    "status": "Illustrative assumption; purity basis not specified in deck"
  },
  {
    "id": "CMP-08",
    "study": "Composition sensitivity",
    "changed": "Fresh H2 purity",
    "tempC": 330,
    "pressureBar": 40,
    "h2Purity": 99.9,
    "triolein": 80,
    "oleic": 15,
    "water": 5,
    "h2Ratio": "5:1 total H2-containing gas basis",
    "yieldPct": 80,
    "safKgH": 3013.0,
    "h2KgH": 220.0,
    "interpretation": "Near-pure H2 gives the highest effective H2 availability among the purity cases.",
    "status": "Illustrative assumption; purity basis not specified in deck"
  },
  {
    "id": "CMP-09",
    "study": "Composition sensitivity",
    "changed": "UCO composition",
    "tempC": 330,
    "pressureBar": 40,
    "h2Purity": 99,
    "triolein": 75,
    "oleic": 20,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 80,
    "safKgH": 3013.0,
    "h2KgH": 215.2,
    "interpretation": "More free oleic acid and less triolein; H2 demand estimate changes by stoichiometric feed composition.",
    "status": "Composition case; yield held at base pending kinetic data"
  },
  {
    "id": "CMP-10",
    "study": "Composition sensitivity",
    "changed": "UCO composition",
    "tempC": 330,
    "pressureBar": 40,
    "h2Purity": 99,
    "triolein": 85,
    "oleic": 10,
    "water": 5,
    "h2Ratio": "5:1 (basis as stated in presentation)",
    "yieldPct": 80,
    "safKgH": 3013.0,
    "h2KgH": 224.4,
    "interpretation": "More triolein and less free oleic acid; estimated stoichiometric H2 demand increases.",
    "status": "Composition case; yield held at base pending kinetic data"
  }
];

export const basis: Basis[] = [
  {
    "parameter": "UCO feed rate",
    "value": "10000",
    "unit": "kg/h",
    "note": "Supplied corrected PFD."
  },
  {
    "parameter": "Base UCO triolein",
    "value": "80",
    "unit": "wt%",
    "note": "Supplied presentation, feed composition."
  },
  {
    "parameter": "Base UCO oleic acid",
    "value": "15",
    "unit": "wt%",
    "note": "Supplied presentation, feed composition."
  },
  {
    "parameter": "Base UCO water",
    "value": "5",
    "unit": "wt%",
    "note": "Supplied presentation, feed composition."
  },
  {
    "parameter": "Base HDO temperature",
    "value": "330",
    "unit": "°C",
    "note": "Supplied presentation and corrected PFD."
  },
  {
    "parameter": "Base HDO pressure",
    "value": "40",
    "unit": "bar",
    "note": "Supplied presentation and corrected PFD."
  },
  {
    "parameter": "H2:oil ratio",
    "value": "5:1",
    "unit": "As stated in presentation",
    "note": "The deck does not define whether this is molar or mass basis. Do not convert it to kg/h until the basis is confirmed."
  },
  {
    "parameter": "HDO base hydrocarbon yield",
    "value": "80",
    "unit": "wt% proxy",
    "note": "Supplied presentation optimization slide."
  },
  {
    "parameter": "Higher-severity yield anchor",
    "value": "85–86",
    "unit": "wt% proxy",
    "note": "Supplied presentation says 360°C or 70 bar gives 85–86%; this workbook's combined 360°C/70 bar case is an estimate, not a directly reported point."
  },
  {
    "parameter": "SAF product rate at base",
    "value": "3013",
    "unit": "kg/h",
    "note": "Shown in supplied corrected PFD; used as a scaling anchor only."
  },
  {
    "parameter": "H2 consumption literature anchor",
    "value": "2.2",
    "unit": "kg H2 / 100 kg UCO",
    "note": "Central value selected from Mannion et al. (2024) reported 1.91–2.49 kg/100 kg UCO for studied UCO compositions."
  },
  {
    "parameter": "H2 consumption range",
    "value": "1.91–2.49",
    "unit": "kg H2 / 100 kg UCO",
    "note": "Mannion et al. (2024), reported range for unknown feedstock UCO compositions."
  },
  {
    "parameter": "H2 purity base assumption",
    "value": "99",
    "unit": "mol%",
    "note": "Not stated in supplied presentation; assumed only to construct two H2-composition cases."
  },
  {
    "parameter": "H2 purity cases",
    "value": "95.0 and 99.9",
    "unit": "mol%",
    "note": "Illustrative sensitivity values; maintain total gas-to-oil ratio at 5:1. Actual purity and recycle composition should come from DWSIM stream compositions."
  },
  {
    "parameter": "UCO composition cases",
    "value": "75/20/5 and 85/10/5",
    "unit": "wt% triolein / oleic acid / water",
    "note": "Illustrative feed-composition perturbations around presentation's 80/15/5 base; each case sums to 100 wt%."
  },
  {
    "parameter": "HDO yield model",
    "value": "78.5–85.5",
    "unit": "wt% proxy",
    "note": "Synthetic interpolation across selected temperature-pressure cases. Only the 80% base and broad 85–86% higher-severity anchor are presentation-derived."
  },
  {
    "parameter": "SAF product scaling",
    "value": "3013 × (scenario yield / 80)",
    "unit": "kg/h",
    "note": "Assumes downstream isomerization, hydrocracking and fractionation selectivity remain unchanged. Not a rigorous product distribution model."
  },
  {
    "parameter": "Separator operating point",
    "value": "55°C, ~20 bar",
    "unit": "°C, bar",
    "note": "Supplied presentation/PFD. H2 recovery values at 15 bar and 65°C are reported separately in the deck; exact 55°C/20bar recovery is not given."
  },
  {
    "parameter": "Freeze point objective",
    "value": "≤ −47",
    "unit": "°C",
    "note": "Supplied presentation objective. No freeze point is predicted in this workbook because no validated composition/property model is supplied."
  }
];

export const trends: Trend[] = [
  {
    "change": "HDO pressure: 30 → 40 → 70 bar",
    "trend": "Higher H2 partial pressure generally supports hydrogenation/HDO and can improve oxygen removal; compression duty and equipment requirements rise.",
    "verify": "HDO conversion, H2 partial pressure, H2 consumption, compressor power, gas recycle."
  },
  {
    "change": "HDO temperature: 330 → 360°C",
    "trend": "Higher temperature can increase reaction rate/conversion, but can also promote cracking, coke formation and hot spots; higher hydrocarbon yield does not automatically mean higher SAF selectivity.",
    "verify": "Reactor outlet composition, C17/C18 distribution, light gas production, catalyst/coke assumptions, reactor duty."
  },
  {
    "change": "Fresh H2 purity: 95 → 99.9 mol%",
    "trend": "At fixed total H2-containing gas-to-oil ratio, higher purity increases the effective H2 feed. The exact conversion response depends on actual gas composition and partial pressure.",
    "verify": "Fresh H2 stream composition, recycle gas composition, H2 partial pressure, purge losses."
  },
  {
    "change": "UCO triolein/oleic acid composition",
    "trend": "Changing triglyceride/FFA split changes stoichiometric hydrogen demand and propane/by-product formation. Water is held at 5 wt% in the two composition cases.",
    "verify": "Component mass balance, reaction stoichiometry, H2 consumption, water load, gas by-products."
  },
  {
    "change": "Best balanced candidate",
    "trend": "330°C, 40 bar, 5:1 as the presentation's stated base operating point. It is a conservative reference, not proven global optimum.",
    "verify": "Compare yield, freeze point ≤ −47°C, H2 use, energy duty, coking risk and product quality."
  },
  {
    "change": "Highest modelled yield candidate",
    "trend": "360°C and 70 bar gives the highest estimated HDO hydrocarbon-yield proxy in this screening table; it is not confirmed as the true optimum because the presentation reports 360°C OR 70 bar, not necessarily their combined effect.",
    "verify": "Run this combined case in DWSIM and assess selectivity, catalyst limits, compression and heat removal."
  }
];

export const sources: Source[] = [
  {
    "topic": "Supplied presentation (primary project basis)",
    "note": "Pages 3–4: UCO feed composition 80 wt% triolein, 15 wt% oleic acid, 5 wt% water; pretreatment sensitivity target ~98°C and ~3 bar; H2:oil ratio stated as 5:1."
  },
  {
    "topic": "Supplied presentation (HDO)",
    "note": "Page 5: HDO base 330°C, 40 bar, Ni-Mo/Al2O3; reaction pathways include HDO, decarboxylation and decarbonylation; effluent cooled from ~330°C to ~55°C."
  },
  {
    "topic": "Supplied presentation (separator)",
    "note": "Page 7: separator ~55°C and ~20 bar; H2-rich gas and C17/C18 liquid; H2 loss in liquid and hydrocarbon loss in gas are identified as engineering problems."
  },
  {
    "topic": "Supplied presentation (downstream)",
    "note": "Pages 8–11: isomerization, hydrocracking, gas-liquid separation and final fractionation; product cut and freeze-point objective are described."
  },
  {
    "topic": "Supplied presentation (optimization)",
    "note": "Page 14: base HDO 330°C, 40 bar, H2:oil 5:1; 80% hydrocarbon yield at base; 360°C or 70 bar gives 85–86% with increased coking/hot-spot/compression concerns. Separator H2 recovery trend: 97.6% at 15 bar and 98% at 65°C."
  },
  {
    "topic": "Corrected PFD image",
    "note": "Feed 10,000 kg/h; first separator V-101 at 55°C/20 bar; HDO R-101 at 330°C/40 bar; isomerization and hydrocracking sections shown downstream; SAF stream S33 shown as 3,013 kg/h."
  },
  {
    "topic": "Mannion et al. (2024), Biofuels, Bioproducts and Biorefining",
    "note": "UCO composition affects hydrogen and energy utilization. Reported hydrogen utilization for studied UCO compositions spans 1.91–2.49 kg per 100 kg UCO. DOI: https://doi.org/10.1002/bbb.2653"
  },
  {
    "topic": "HEFA review, Catalysts (2022)",
    "note": "Review discusses HEFA hydrotreatment, hydroisomerization, hydrocracking, high H2 requirement and importance of catalyst/process conditions. https://www.mdpi.com/2073-4344/12/2/237"
  },
  {
    "topic": "HEFA review, ACS Energy & Fuels (2026)",
    "note": "Review describes HDO/DCX/DCN trade-offs: HDO preserves carbon number but has higher H2 demand; DCX/DCN reduce H2 demand but lose carbon as CO2/CO. https://pubs.acs.org/enfuem/article/doi/10.1021/acs.energyfuels.6c03176/5458019/HEFA-Derived-Sustainable-Aviation-Fuel-A-Review-of"
  },
  {
    "topic": "Critical limitation",
    "note": "This workbook is a research-informed synthetic screening dataset, NOT measured plant data and NOT a DWSIM run. The supplied presentation itself states that the optimization windows are from simulation studies but are not automated; the numeric scenario rows beyond explicit deck anchors are estimated."
  },
  {
    "topic": "How to replace estimates",
    "note": "Run the same 10 cases in DWSIM by changing only the designated variable(s), export stream and unit-operation results, then replace estimated yield/H2 consumption/SAF rate with converged simulation outputs. Confirm H2:oil ratio basis, H2 purity, reaction conversions, thermodynamic package, and component slate first."
  }
];
