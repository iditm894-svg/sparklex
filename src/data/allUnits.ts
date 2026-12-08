import type { MicroLearningUnit } from '../types/curriculum';
import { JUNIOR_HIGH_UNITS } from './unitsJuniorHigh';
import { JUNIOR_HIGH_EXTRA_UNITS } from './unitsJuniorHighExtra';
import { HIGH_SCHOOL_UNITS_PART1 } from './unitsHighSchoolPart1';
import { HIGH_SCHOOL_UNITS_PART2 } from './unitsHighSchoolPart2';
import { BAGRUT_5PT_UNITS } from './unitsBagrut';
import { LITERATURE_UNIT } from './unitLiterature';

export const BUILTIN_MICRO_UNITS: MicroLearningUnit[] = [
  ...JUNIOR_HIGH_UNITS,
  ...JUNIOR_HIGH_EXTRA_UNITS,
  ...HIGH_SCHOOL_UNITS_PART1,
  ...HIGH_SCHOOL_UNITS_PART2,
  ...BAGRUT_5PT_UNITS,
  LITERATURE_UNIT,
];
